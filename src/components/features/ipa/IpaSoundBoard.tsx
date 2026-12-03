'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Lightbulb, Speech, Volume2 } from 'lucide-react';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { IpaGroup, IpaSound } from '@/content/schema';
import { playSampleAudio, stopSampleAudio } from '@/domain/audio/player';
import { cn } from '@/lib/utils';

export interface IpaSoundBoardProps {
  sounds: IpaSound[];
  mode: 'lesson' | 'full';
  titleVi?: string;
  subtitleVi?: string;
  referenceVideoUrl?: string;
}

const IPA_GROUPS: ReadonlyArray<{ key: IpaGroup; labelVi: string }> = [
  { key: 'monophthong', labelVi: 'Nguyên âm đơn' },
  { key: 'diphthong', labelVi: 'Nguyên âm đôi' },
  { key: 'consonant', labelVi: 'Phụ âm' },
];

function isIpaGroup(value: string): value is IpaGroup {
  return value === 'monophthong' || value === 'diphthong' || value === 'consonant';
}

function formatIpaSymbol(symbol: string): string {
  const trimmed = symbol.trim();
  if (trimmed.startsWith('/') && trimmed.endsWith('/')) {
    return trimmed;
  }
  return `/${trimmed}/`;
}

export function IpaSoundBoard({
  sounds,
  mode,
  titleVi,
  subtitleVi,
  referenceVideoUrl,
}: IpaSoundBoardProps) {
  const groupedSounds = useMemo(() => {
    const groups: Record<IpaGroup, IpaSound[]> = {
      monophthong: [],
      diphthong: [],
      consonant: [],
    };
    for (const sound of sounds) {
      groups[sound.group].push(sound);
    }
    return groups;
  }, [sounds]);

  const initialGroup: IpaGroup = useMemo(() => {
    const firstNonEmpty = IPA_GROUPS.find((group) => groupedSounds[group.key].length > 0);
    return firstNonEmpty?.key ?? 'monophthong';
  }, [groupedSounds]);

  const [activeGroup, setActiveGroup] = useState<IpaGroup>(initialGroup);
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(() => {
    if (mode === 'full') {
      return groupedSounds[initialGroup][0]?.symbol ?? sounds[0]?.symbol ?? null;
    }
    return sounds[0]?.symbol ?? null;
  });

  const playedBySelfRef = useRef(false);

  useEffect(() => {
    return () => {
      if (playedBySelfRef.current) {
        stopSampleAudio();
      }
    };
  }, []);

  if (sounds.length === 0) {
    return null;
  }

  const visibleSounds = mode === 'full' ? groupedSounds[activeGroup] : sounds;
  const selected =
    visibleSounds.find((sound) => sound.symbol === selectedSymbol) ??
    visibleSounds[0] ??
    sounds[0] ??
    null;

  const resolvedTitle =
    titleVi ??
    (mode === 'full' ? 'Bảng 44 âm IPA chuẩn Anh – Mỹ' : 'Âm IPA trọng tâm bài này');
  const resolvedSubtitle =
    subtitleVi ??
    (mode === 'full'
      ? 'Chạm vào từng âm để nghe mẫu ngay, xem cách đặt khẩu hình và lưu ý riêng cho người Việt.'
      : 'Chạm vào từng âm để nghe nhanh và làm quen khẩu hình trước khi học từ vựng.');

  function handleGroupChange(value: string) {
    if (!isIpaGroup(value)) {
      return;
    }
    setActiveGroup(value);
    const firstInGroup = groupedSounds[value][0];
    setSelectedSymbol(firstInGroup?.symbol ?? null);
  }

  async function handleSelectSound(sound: IpaSound) {
    setSelectedSymbol(sound.symbol);
    const firstExample = sound.examples[0];
    if (!firstExample) {
      return;
    }

    playedBySelfRef.current = true;
    const result = await playSampleAudio(
      firstExample.word,
      'normal',
      firstExample.audioUrl
    );
    if (!result.ok) {
      playedBySelfRef.current = false;
      toast.info(result.reasonVi);
    }
  }

  function renderTileGrid(items: IpaSound[]) {
    return (
      <div
        className={cn(
          'grid min-w-0 gap-2',
          mode === 'lesson' ? 'grid-cols-3 sm:grid-cols-4' : 'grid-cols-4 sm:grid-cols-6'
        )}
      >
        {items.map((sound) => {
          const isSelected = selected?.symbol === sound.symbol;
          const formattedSymbol = formatIpaSymbol(sound.symbol);
          const firstWord = sound.examples[0]?.word ?? '';

          return (
            <Button
              key={sound.symbol}
              type="button"
              variant="outline"
              onClick={() => void handleSelectSound(sound)}
              aria-pressed={isSelected}
              aria-label={`Âm ${formattedSymbol} — ${sound.labelVi}${firstWord ? `, ví dụ ${firstWord}` : ''}`}
              className={cn(
                'h-auto min-h-12 min-w-0 flex-col gap-0.5 rounded-xl px-1.5 py-2 text-center shadow-none transition-colors',
                isSelected
                  ? 'border-primary bg-secondary text-primary ring-1 ring-primary/30 hover:bg-secondary hover:text-primary'
                  : 'border-border bg-background text-foreground hover:bg-secondary/60 hover:text-foreground'
              )}
            >
              <span className="font-mono text-base font-medium leading-tight">
                {formattedSymbol}
              </span>
              {firstWord ? (
                <span className="w-full truncate text-xs font-normal text-muted-foreground">
                  {firstWord}
                </span>
              ) : null}
            </Button>
          );
        })}
      </div>
    );
  }

  return (
    <Card className="min-w-0 overflow-hidden border-border bg-card shadow-xs">
      <CardHeader className="space-y-3 px-4 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <div className="flex items-start gap-2">
              <Volume2
                className="mt-1.5 size-4 shrink-0 text-primary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <CardTitle className="font-serif text-lg font-normal leading-snug tracking-tight text-foreground sm:text-xl">
                {resolvedTitle}
              </CardTitle>
            </div>
            <CardDescription className="text-sm leading-relaxed text-muted-foreground">
              {resolvedSubtitle}
            </CardDescription>
          </div>

          {mode === 'full' && referenceVideoUrl ? (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="min-h-11 shrink-0 rounded-lg border-border text-xs sm:text-sm"
            >
              <a href={referenceVideoUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="size-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Xem video khẩu hình YouTube</span>
              </a>
            </Button>
          ) : null}
        </div>
      </CardHeader>

      <CardContent className="min-w-0 space-y-4 px-4 sm:px-6">
        {mode === 'full' ? (
          <Tabs value={activeGroup} onValueChange={handleGroupChange} className="min-w-0 gap-4">
            <TabsList className="grid h-auto w-full grid-cols-3 gap-1 rounded-xl bg-muted p-1 group-data-[orientation=horizontal]/tabs:h-auto">
              {IPA_GROUPS.map((group) => (
                <TabsTrigger
                  key={group.key}
                  value={group.key}
                  className="h-auto min-h-11 min-w-0 whitespace-normal rounded-lg px-2 py-2 text-center text-xs leading-tight sm:text-sm"
                >
                  {group.labelVi} ({groupedSounds[group.key].length})
                </TabsTrigger>
              ))}
            </TabsList>

            {IPA_GROUPS.map((group) => (
              <TabsContent key={group.key} value={group.key} className="min-w-0">
                {renderTileGrid(groupedSounds[group.key])}
              </TabsContent>
            ))}
          </Tabs>
        ) : (
          renderTileGrid(sounds)
        )}

        {selected ? (
          <div className="min-w-0 space-y-4 rounded-xl border border-border bg-background/70 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2.5">
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="font-mono text-2xl font-medium tracking-tight text-primary">
                    {formatIpaSymbol(selected.symbol)}
                  </span>
                  <h3 className="text-base font-semibold leading-snug text-foreground">
                    {selected.labelVi}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {selected.voiced !== undefined ? (
                  <Badge variant="secondary" className="rounded-full font-normal">
                    {selected.voiced ? 'Hữu thanh (rung cổ họng)' : 'Vô thanh (bật hơi)'}
                  </Badge>
                ) : null}
                {selected.pairWith ? (
                  <Badge variant="outline" className="rounded-full font-normal">
                    <span>Dễ nhầm với</span>
                    <span className="font-mono text-primary">
                      {formatIpaSymbol(selected.pairWith)}
                    </span>
                  </Badge>
                ) : null}
              </div>
            </div>

            <div className="grid min-w-0 gap-3 sm:grid-cols-2">
              <div className="min-w-0 space-y-1.5 rounded-xl border border-border bg-secondary/50 p-3.5 text-sm leading-relaxed">
                <p className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                  <Speech
                    className="size-4 shrink-0 text-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Cách đặt khẩu hình miệng</span>
                </p>
                <p className="text-sm leading-relaxed text-foreground">{selected.mouthGuideVi}</p>
              </div>

              <div className="min-w-0 space-y-1.5 rounded-xl border border-border bg-accent p-3.5 text-sm leading-relaxed text-accent-foreground">
                <p className="flex items-center gap-1.5 text-xs font-medium">
                  <Lightbulb className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Lưu ý cho người Việt</span>
                </p>
                <p className="text-sm leading-relaxed">{selected.vietTipVi}</p>
              </div>
            </div>

            <div className="min-w-0 space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                Từ ví dụ — bấm nghe 1.0x hoặc chậm 0.75x
              </p>
              <div className="grid min-w-0 gap-2">
                {selected.examples.map((ex) => (
                  <div
                    key={`${selected.symbol}-${ex.word}`}
                    className="flex min-w-0 flex-wrap items-center justify-between gap-2.5 rounded-xl border border-border bg-card px-3.5 py-2.5"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-sm font-semibold text-foreground">{ex.word}</span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {ex.phonetic}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {ex.meaningVi}
                      </p>
                    </div>
                    <AudioPlayButton
                      text={ex.word}
                      audioUrl={ex.audioUrl}
                      compact
                      className="shrink-0"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
