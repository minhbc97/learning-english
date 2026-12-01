'use client';

import { type FormEvent, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  Loader2,
  Plus,
  RefreshCw,
  RotateCw,
  Search,
  Sparkles,
  Star,
  Trash2,
} from 'lucide-react';
import { toast } from 'sonner';
import { AudioPlayButton } from '@/components/features/audio/AudioPlayButton';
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
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { APP_DEFAULTS } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import type { SrsRating } from '@/domain/srs';
import type { GeneratedCard } from '@/providers/ai/schemas';
import type { Flashcard, FlashcardFilter } from '@/repositories/flashcardRepository';
import { cn } from '@/lib/utils';

interface FlashcardWorkspaceProps {
  initialDueCards: Flashcard[];
  initialAllCards: Flashcard[];
}

type DirectionMode = 'en-vi' | 'vi-en';

interface ApiEnvelope<T> {
  data?: T;
  error?: { code?: string; message?: string };
}

const FILTER_OPTIONS: ReadonlyArray<{ id: FlashcardFilter; label: string }> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'due', label: 'Đến hạn' },
  { id: 'starred', label: 'Đánh dấu sao' },
  { id: 'lesson', label: 'Từ bài học' },
  { id: 'custom', label: 'Tự thêm' },
];

function getBrowserDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function FlashcardWorkspace({
  initialDueCards,
  initialAllCards,
}: FlashcardWorkspaceProps) {
  const [reviewQueue, setReviewQueue] = useState<Flashcard[]>(initialDueCards);
  const [flipped, setFlipped] = useState(false);
  const [direction, setDirection] = useState<DirectionMode>('en-vi');
  const [reviewing, setReviewing] = useState(false);
  const [mnemonicLoading, setMnemonicLoading] = useState(false);
  const [loadingPracticeAll, setLoadingPracticeAll] = useState(false);

  const [notebookCards, setNotebookCards] = useState<Flashcard[]>(initialAllCards);
  const [activeFilter, setActiveFilter] = useState<FlashcardFilter>('all');
  const [loadingFilter, setLoadingFilter] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [addOpen, setAddOpen] = useState(false);
  const [frontEn, setFrontEn] = useState('');
  const [backVi, setBackVi] = useState('');
  const [phonetic, setPhonetic] = useState('');
  const [stressGuide, setStressGuide] = useState('');
  const [exampleEn, setExampleEn] = useState('');
  const [exampleVi, setExampleVi] = useState('');
  const [cefrLevel, setCefrLevel] = useState<string>(APP_DEFAULTS.DEFAULT_CEFR_LEVEL);
  const [tags, setTags] = useState<string[]>([]);
  const [aiFilling, setAiFilling] = useState(false);
  const [savingCard, setSavingCard] = useState(false);

  const currentCard = reviewQueue[0] ?? null;

  const filteredNotebookCards = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return notebookCards;
    return notebookCards.filter((card) => {
      const haystack = [
        card.frontEn,
        card.backVi,
        card.topic ?? '',
        card.exampleEn,
        ...card.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [notebookCards, searchQuery]);

  function syncCardUpdate(updated: Flashcard) {
    setReviewQueue((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    setNotebookCards((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
  }

  function handleFlipCard() {
    setFlipped((prev) => !prev);
  }

  async function handleToggleStar(card: Flashcard) {
    const nextStarred = !card.starred;
    const optimistic = { ...card, starred: nextStarred };
    syncCardUpdate(optimistic);

    try {
      const response = await fetch(`/api/flashcards/${encodeURIComponent(card.id)}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ starred: nextStarred }),
      });

      const payload = (await response.json().catch(() => null)) as ApiEnvelope<Flashcard> | null;
      if (!response.ok || !payload?.data) {
        syncCardUpdate(card);
        toast.error(payload?.error?.message ?? VI_COPY.errors.internal);
        return;
      }

      syncCardUpdate(payload.data);
    } catch {
      syncCardUpdate(card);
      toast.error(VI_COPY.errors.internal);
    }
  }

  async function handleGenerateMnemonic(card: Flashcard) {
    if (mnemonicLoading) return;
    setMnemonicLoading(true);

    try {
      const response = await fetch('/api/ai/mnemonic', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ cardId: card.id }),
      });

      const payload = (await response
        .json()
        .catch(() => null)) as ApiEnvelope<{ card: Flashcard; mnemonicVi: string }> | null;

      if (!response.ok || !payload?.data) {
        toast.error(payload?.error?.message ?? VI_COPY.errors.aiUnavailable);
        return;
      }

      syncCardUpdate(payload.data.card);
    } catch {
      toast.error(VI_COPY.errors.aiUnavailable);
    } finally {
      setMnemonicLoading(false);
    }
  }

  async function handleReview(rating: SrsRating) {
    if (!currentCard || reviewing) return;
    setReviewing(true);

    try {
      const response = await fetch(`/api/flashcards/${encodeURIComponent(currentCard.id)}/review`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          rating,
          dateKey: getBrowserDateKey(),
          tzOffsetMinutes: new Date().getTimezoneOffset(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as ApiEnvelope<Flashcard> | null;
      if (!response.ok || !payload?.data) {
        toast.error(payload?.error?.message ?? VI_COPY.errors.internal);
        return;
      }

      const updatedCard = payload.data;
      setNotebookCards((prev) =>
        prev.map((item) => (item.id === updatedCard.id ? updatedCard : item))
      );

      setFlipped(false);
      if (rating === 'forgot') {
        setReviewQueue((prev) => {
          const rest = prev.slice(1);
          return [...rest, updatedCard];
        });
        toast.info('Đã xếp thẻ này lại cuối lượt để bạn ôn thêm 1 lần nữa nhé.');
      } else {
        setReviewQueue((prev) => prev.slice(1));
      }
    } catch {
      toast.error(VI_COPY.errors.internal);
    } finally {
      setReviewing(false);
    }
  }

  async function handleStudyAllFallback() {
    if (loadingPracticeAll) return;
    setLoadingPracticeAll(true);

    try {
      const response = await fetch('/api/flashcards?filter=all');
      const payload = (await response.json().catch(() => null)) as ApiEnvelope<Flashcard[]> | null;
      if (!response.ok || !payload?.data) {
        toast.error(payload?.error?.message ?? VI_COPY.errors.internal);
        return;
      }

      if (payload.data.length === 0) {
        toast.info('Bạn chưa có thẻ nào trong Sổ từ. Học xong bài đầu tiên hoặc tự thêm từ nhé!');
        return;
      }

      setReviewQueue(payload.data);
      setNotebookCards(payload.data);
      setFlipped(false);
    } catch {
      toast.error(VI_COPY.errors.internal);
    } finally {
      setLoadingPracticeAll(false);
    }
  }

  async function handleSelectFilter(filter: FlashcardFilter) {
    setActiveFilter(filter);
    setLoadingFilter(true);

    try {
      const response = await fetch(`/api/flashcards?filter=${encodeURIComponent(filter)}`);
      const payload = (await response.json().catch(() => null)) as ApiEnvelope<Flashcard[]> | null;
      if (!response.ok || !payload?.data) {
        toast.error(payload?.error?.message ?? VI_COPY.errors.internal);
        return;
      }
      setNotebookCards(payload.data);
    } catch {
      toast.error(VI_COPY.errors.internal);
    } finally {
      setLoadingFilter(false);
    }
  }

  async function handleAiFillCard() {
    const trimmed = frontEn.trim();
    if (!trimmed || aiFilling) return;
    setAiFilling(true);

    try {
      const response = await fetch('/api/ai/generate-card', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ termEn: trimmed }),
      });

      const payload = (await response
        .json()
        .catch(() => null)) as ApiEnvelope<GeneratedCard> | null;

      if (!response.ok || !payload?.data) {
        toast.error(payload?.error?.message ?? VI_COPY.errors.aiUnavailable);
        return;
      }

      const generated = payload.data;
      setFrontEn(generated.frontEn);
      setBackVi(generated.backVi);
      setPhonetic(generated.phonetic);
      setStressGuide(generated.stressGuide);
      setExampleEn(generated.exampleEn);
      setExampleVi(generated.exampleVi);
      setCefrLevel(generated.cefrLevel);
      setTags(generated.tags);
      toast.success('AI đã điền sẵn thông tin — bạn xem lại rồi bấm lưu nhé.');
    } catch {
      toast.error(VI_COPY.errors.aiUnavailable);
    } finally {
      setAiFilling(false);
    }
  }

  async function handleSaveNewCard(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!frontEn.trim() || !backVi.trim() || savingCard) return;

    setSavingCard(true);
    try {
      const response = await fetch('/api/flashcards', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          frontEn: frontEn.trim(),
          backVi: backVi.trim(),
          phonetic: phonetic.trim(),
          stressGuide: stressGuide.trim() || null,
          exampleEn: exampleEn.trim(),
          exampleVi: exampleVi.trim(),
          cefrLevel: cefrLevel.trim() || APP_DEFAULTS.DEFAULT_CEFR_LEVEL,
          tags,
        }),
      });

      const payload = (await response
        .json()
        .catch(() => null)) as ApiEnvelope<{ card: Flashcard; created: boolean }> | null;

      if (!response.ok || !payload?.data) {
        toast.error(payload?.error?.message ?? VI_COPY.errors.validation);
        return;
      }

      const { card, created } = payload.data;
      if (created) {
        setNotebookCards((prev) => [card, ...prev]);
        setReviewQueue((prev) => [...prev, card]);
        toast.success(`Đã thêm "${card.frontEn}" vào Sổ từ của bạn.`);
      } else {
        toast.info(`Từ "${card.frontEn}" đã có sẵn trong Sổ từ rồi.`);
      }

      setFrontEn('');
      setBackVi('');
      setPhonetic('');
      setStressGuide('');
      setExampleEn('');
      setExampleVi('');
      setCefrLevel(APP_DEFAULTS.DEFAULT_CEFR_LEVEL);
      setTags([]);
      setAddOpen(false);
    } catch {
      toast.error(VI_COPY.errors.internal);
    } finally {
      setSavingCard(false);
    }
  }

  async function handleDeleteCard(card: Flashcard) {
    try {
      const response = await fetch(`/api/flashcards/${encodeURIComponent(card.id)}`, {
        method: 'DELETE',
      });
      const payload = (await response
        .json()
        .catch(() => null)) as ApiEnvelope<{ deleted: true; id: string }> | null;

      if (!response.ok || !payload?.data) {
        toast.error(payload?.error?.message ?? VI_COPY.errors.internal);
        return;
      }

      setNotebookCards((prev) => prev.filter((item) => item.id !== card.id));
      setReviewQueue((prev) => prev.filter((item) => item.id !== card.id));
      toast.success(`Đã xóa thẻ "${card.frontEn}".`);
    } catch {
      toast.error(VI_COPY.errors.internal);
    }
  }

  return (
    <Tabs defaultValue="review" className="space-y-5">
      <TabsList className="grid h-11 w-full grid-cols-2 rounded-xl bg-muted p-1">
        <TabsTrigger value="review" className="min-h-9 rounded-lg text-sm">
          {VI_COPY.flashcards.tabReview}
        </TabsTrigger>
        <TabsTrigger value="notebook" className="min-h-9 rounded-lg text-sm">
          {VI_COPY.flashcards.tabNotebook}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="review" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="secondary" className="rounded-full px-3 py-1 font-normal">
            <Layers className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>
              {reviewQueue.length > 0
                ? `Còn ${reviewQueue.length} thẻ trong lượt ôn`
                : 'Đã ôn hết lượt đến hạn'}
            </span>
          </Badge>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setDirection((prev) => (prev === 'en-vi' ? 'vi-en' : 'en-vi'));
              setFlipped(false);
            }}
            className="min-h-9 rounded-lg text-xs"
          >
            <RefreshCw className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>
              {direction === 'en-vi'
                ? VI_COPY.flashcards.directionEnVi
                : VI_COPY.flashcards.directionViEn}
            </span>
          </Button>
        </div>

        {currentCard ? (
          <div className="space-y-4">
            <Card className="min-h-72 justify-between border-border bg-card shadow-xs">
              <CardHeader className="flex-row items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="outline" className="rounded-full font-mono text-xs">
                    {currentCard.cefrLevel}
                  </Badge>
                  {currentCard.topic ? (
                    <Badge variant="secondary" className="rounded-full text-xs font-normal">
                      {currentCard.topic}
                    </Badge>
                  ) : null}
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={currentCard.starred ? 'Bỏ đánh dấu sao' : 'Đánh dấu sao'}
                  onClick={() => void handleToggleStar(currentCard)}
                  className="rounded-full"
                >
                  <Star
                    className={cn(
                      'size-4',
                      currentCard.starred
                        ? 'fill-primary text-primary'
                        : 'text-muted-foreground'
                    )}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Button>
              </CardHeader>

              <CardContent className="space-y-4 py-2 text-center">
                {!flipped ? (
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={handleFlipCard}
                      aria-pressed={flipped}
                      className="w-full cursor-pointer rounded-xl px-2 py-4 text-center transition-colors hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {direction === 'en-vi' ? (
                        <div className="space-y-2.5">
                          <p className="font-serif text-3xl font-normal tracking-tight text-foreground">
                            {currentCard.frontEn}
                          </p>
                          {currentCard.phonetic || currentCard.stressGuide ? (
                            <div className="flex flex-wrap items-center justify-center gap-2">
                              {currentCard.phonetic ? (
                                <span className="font-mono text-sm text-muted-foreground">
                                  {currentCard.phonetic}
                                </span>
                              ) : null}
                              {currentCard.stressGuide ? (
                                <Badge variant="secondary" className="rounded-full font-mono text-xs">
                                  {currentCard.stressGuide}
                                </Badge>
                              ) : null}
                            </div>
                          ) : null}
                        </div>
                      ) : (
                        <p className="font-serif text-2xl font-normal tracking-tight text-foreground">
                          {currentCard.backVi}
                        </p>
                      )}
                    </button>

                    {direction === 'en-vi' ? (
                      <div className="flex justify-center pt-1">
                        <AudioPlayButton
                          text={currentCard.frontEn}
                          audioUrl={currentCard.audioUrl}
                          compact
                        />
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <div className="space-y-4 text-left">
                    <button
                      type="button"
                      onClick={handleFlipCard}
                      aria-pressed={flipped}
                      className="w-full cursor-pointer space-y-1.5 rounded-xl px-2 py-2 text-center transition-colors hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <p className="font-serif text-2xl font-normal tracking-tight text-foreground">
                        {currentCard.frontEn}
                      </p>
                      <p className="text-base font-medium text-primary">{currentCard.backVi}</p>
                      {currentCard.phonetic ? (
                        <p className="font-mono text-xs text-muted-foreground">
                          {currentCard.phonetic}
                          {currentCard.stressGuide ? ` · ${currentCard.stressGuide}` : ''}
                        </p>
                      ) : null}
                    </button>

                    <div className="flex justify-center">
                      <AudioPlayButton
                        text={currentCard.frontEn}
                        audioUrl={currentCard.audioUrl}
                        compact
                      />
                    </div>

                    {currentCard.exampleEn ? (
                      <div className="space-y-1.5 rounded-xl border border-border bg-secondary/60 p-3.5">
                        <p className="text-sm font-medium text-foreground">
                          {currentCard.exampleEn}
                        </p>
                        {currentCard.exampleVi ? (
                          <p className="text-xs leading-relaxed text-muted-foreground">
                            {currentCard.exampleVi}
                          </p>
                        ) : null}
                        <AudioPlayButton
                          text={currentCard.exampleEn}
                          compact
                          showSlow={false}
                          className="pt-1"
                        />
                      </div>
                    ) : null}

                    <div className="space-y-2">
                      {currentCard.mnemonicVi ? (
                        <div className="rounded-xl border border-border bg-accent p-3.5 text-xs leading-relaxed text-accent-foreground">
                          <span className="font-medium">Mẹo nhớ nhanh: </span>
                          {currentCard.mnemonicVi}
                        </div>
                      ) : null}

                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={mnemonicLoading}
                        onClick={() => void handleGenerateMnemonic(currentCard)}
                        className="min-h-9 rounded-lg text-xs"
                      >
                        {mnemonicLoading ? (
                          <Loader2
                            className="size-3.5 animate-spin"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        ) : (
                          <Sparkles className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                        )}
                        <span>
                          {currentCard.mnemonicVi
                            ? 'Tạo mẹo nhớ khác'
                            : VI_COPY.flashcards.askMnemonic}
                        </span>
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>

              <CardFooter className="justify-center border-t border-border pt-3">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleFlipCard}
                  className="text-xs font-normal text-muted-foreground"
                >
                  <RotateCw className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>{flipped ? 'Chạm để lật về mặt trước' : VI_COPY.flashcards.flipHint}</span>
                </Button>
              </CardFooter>
            </Card>

            <div className="space-y-2">
              <p className="text-center text-xs text-muted-foreground">
                {flipped
                  ? 'Bạn thấy mình nhớ từ này ở mức nào?'
                  : 'Lật thẻ kiểm tra nghĩa rồi chọn mức độ nhớ bên dưới nhé.'}
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  disabled={reviewing}
                  onClick={() => void handleReview('forgot')}
                  className="min-h-11 border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  {VI_COPY.flashcards.ratingForgot}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  disabled={reviewing}
                  onClick={() => void handleReview('hard')}
                  className="min-h-11 border border-border text-foreground"
                >
                  {VI_COPY.flashcards.ratingHard}
                </Button>
                <Button
                  type="button"
                  disabled={reviewing}
                  onClick={() => void handleReview('easy')}
                  className="min-h-11"
                >
                  {VI_COPY.flashcards.ratingEasy}
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <Card className="border-border bg-card shadow-xs">
            <CardHeader className="items-start space-y-3">
              <div className="flex size-11 items-center justify-center rounded-full bg-success/15 text-success">
                <CheckCircle2 className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <CardTitle className="font-serif text-xl font-normal tracking-tight text-foreground">
                {VI_COPY.home.allCardsCaughtUp}
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                {VI_COPY.flashcards.emptyDue}
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button
                type="button"
                variant="secondary"
                disabled={loadingPracticeAll}
                onClick={() => void handleStudyAllFallback()}
                className="min-h-11"
              >
                {loadingPracticeAll ? (
                  <Loader2 className="size-4 animate-spin" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Layers className="size-4" strokeWidth={1.75} aria-hidden="true" />
                )}
                <span>{VI_COPY.flashcards.studyAllFallback}</span>
              </Button>
            </CardFooter>
          </Card>
        )}
      </TabsContent>

      <TabsContent value="notebook" className="space-y-4">
        <Card className="border-border bg-card shadow-xs">
          <CardHeader className="flex-row items-center justify-between gap-3 space-y-0">
            <div>
              <CardTitle className="font-serif text-lg font-normal tracking-tight text-foreground">
                Thêm từ mới vào Sổ từ
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                Gõ từ hoặc cụm tiếng Anh rồi bấm AI điền hộ cho nhanh.
              </CardDescription>
            </div>
            <Button
              type="button"
              variant={addOpen ? 'secondary' : 'outline'}
              size="sm"
              onClick={() => setAddOpen((prev) => !prev)}
              className="min-h-10 rounded-lg"
            >
              <Plus className="size-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{addOpen ? 'Thu gọn' : 'Thêm thẻ'}</span>
              {addOpen ? (
                <ChevronUp className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <ChevronDown className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </Button>
          </CardHeader>

          {addOpen ? (
            <CardContent>
              <form onSubmit={handleSaveNewCard} className="space-y-3">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    value={frontEn}
                    onChange={(event) => setFrontEn(event.target.value)}
                    placeholder="Từ hoặc cụm tiếng Anh (vd: reschedule)"
                    aria-label="Từ tiếng Anh"
                    className="min-h-11 bg-background"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={aiFilling || !frontEn.trim()}
                    onClick={() => void handleAiFillCard()}
                    className="min-h-11 shrink-0"
                  >
                    {aiFilling ? (
                      <Loader2
                        className="size-4 animate-spin"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    ) : (
                      <Sparkles className="size-4" strokeWidth={1.75} aria-hidden="true" />
                    )}
                    <span>{aiFilling ? 'Đang điền...' : VI_COPY.flashcards.aiFillCard}</span>
                  </Button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Input
                    value={backVi}
                    onChange={(event) => setBackVi(event.target.value)}
                    placeholder="Nghĩa tiếng Việt (bắt buộc)"
                    aria-label="Nghĩa tiếng Việt"
                    className="min-h-10 bg-background"
                  />
                  <Input
                    value={phonetic}
                    onChange={(event) => setPhonetic(event.target.value)}
                    placeholder="Phiên âm IPA (vd: /ˌriːˈskedʒ.uːl/)"
                    aria-label="Phiên âm IPA"
                    className="min-h-10 bg-background font-mono text-xs"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Input
                    value={stressGuide}
                    onChange={(event) => setStressGuide(event.target.value)}
                    placeholder="Mẹo nhấn âm (vd: re-SKED-jool)"
                    aria-label="Mẹo nhấn âm"
                    className="min-h-10 bg-background font-mono text-xs"
                  />
                  <Input
                    value={cefrLevel}
                    onChange={(event) => setCefrLevel(event.target.value)}
                    placeholder="Trình độ (A1, A2...)"
                    aria-label="Trình độ CEFR"
                    className="min-h-10 bg-background font-mono text-xs"
                  />
                </div>

                <Input
                  value={exampleEn}
                  onChange={(event) => setExampleEn(event.target.value)}
                  placeholder="Câu ví dụ tiếng Anh"
                  aria-label="Câu ví dụ tiếng Anh"
                  className="min-h-10 bg-background"
                />
                <Input
                  value={exampleVi}
                  onChange={(event) => setExampleVi(event.target.value)}
                  placeholder="Dịch câu ví dụ tiếng Việt"
                  aria-label="Dịch câu ví dụ"
                  className="min-h-10 bg-background"
                />

                <Button
                  type="submit"
                  disabled={savingCard || !frontEn.trim() || !backVi.trim()}
                  className="min-h-11 w-full sm:w-auto"
                >
                  {savingCard ? (
                    <Loader2
                      className="size-4 animate-spin"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  ) : (
                    <Plus className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span>{VI_COPY.flashcards.addCardSubmit}</span>
                </Button>
              </form>
            </CardContent>
          ) : null}
        </Card>

        <div className="space-y-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <Input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Tìm nhanh theo từ tiếng Anh, nghĩa Việt hoặc chủ đề..."
              aria-label="Tìm kiếm thẻ từ"
              className="min-h-11 bg-card pl-9"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FILTER_OPTIONS.map((option) => {
              const active = activeFilter === option.id;
              return (
                <Button
                  key={option.id}
                  type="button"
                  variant={active ? 'default' : 'outline'}
                  size="sm"
                  disabled={loadingFilter}
                  onClick={() => void handleSelectFilter(option.id)}
                  className="min-h-9 rounded-full px-3.5 text-xs"
                >
                  {option.label}
                </Button>
              );
            })}
          </div>
        </div>

        <Separator />

        {loadingFilter ? (
          <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" strokeWidth={1.75} aria-hidden="true" />
            <span>Đang tải danh sách thẻ...</span>
          </div>
        ) : filteredNotebookCards.length === 0 ? (
          <Card className="border-border bg-card shadow-xs">
            <CardContent className="py-8 text-center text-sm text-muted-foreground">
              Chưa có thẻ nào khớp bộ lọc này. Bạn thử đổi bộ lọc hoặc thêm một từ mới nhé.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {filteredNotebookCards.map((card) => (
              <Card key={card.id} className="border-border bg-card py-4 shadow-xs">
                <CardContent className="space-y-2.5 px-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <p className="font-serif text-lg font-normal text-foreground">
                          {card.frontEn}
                        </p>
                        {card.phonetic ? (
                          <span className="font-mono text-xs text-muted-foreground">
                            {card.phonetic}
                          </span>
                        ) : null}
                      </div>
                      <p className="text-sm font-medium text-primary">{card.backVi}</p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={card.starred ? 'Bỏ đánh dấu sao' : 'Đánh dấu sao'}
                        onClick={() => void handleToggleStar(card)}
                        className="rounded-full"
                      >
                        <Star
                          className={cn(
                            'size-4',
                            card.starred
                              ? 'fill-primary text-primary'
                              : 'text-muted-foreground'
                          )}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Xóa thẻ ${card.frontEn}`}
                        onClick={() => void handleDeleteCard(card)}
                        className="rounded-full text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      </Button>
                    </div>
                  </div>

                  {card.exampleEn ? (
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {card.exampleEn}
                    </p>
                  ) : null}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="outline" className="rounded-full font-mono text-xs">
                        {card.cefrLevel}
                      </Badge>
                      <Badge variant="secondary" className="rounded-full text-xs font-normal">
                        {card.sourceLessonId ? 'Từ bài học' : 'Tự thêm'}
                      </Badge>
                      {card.topic ? (
                        <Badge variant="secondary" className="rounded-full text-xs font-normal">
                          {card.topic}
                        </Badge>
                      ) : null}
                    </div>

                    <AudioPlayButton
                      text={card.frontEn}
                      audioUrl={card.audioUrl}
                      compact
                      showSlow={false}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
}
