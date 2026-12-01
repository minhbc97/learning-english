'use client';

import { useEffect, useRef, useState } from 'react';
import { Gauge, Volume2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { VI_COPY } from '@/copy/vi';
import {
  playSampleAudio,
  stopSampleAudio,
  type PlaybackSpeed,
} from '@/domain/audio/player';
import { cn } from '@/lib/utils';

interface AudioPlayButtonProps {
  text: string;
  audioUrl?: string | null;
  showSlow?: boolean;
  compact?: boolean;
  className?: string;
}

export function AudioPlayButton({
  text,
  audioUrl,
  showSlow = true,
  compact = false,
  className,
}: AudioPlayButtonProps) {
  const [activeSpeed, setActiveSpeed] = useState<PlaybackSpeed | null>(null);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const playedBySelfRef = useRef(false);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      if (playedBySelfRef.current) {
        stopSampleAudio();
      }
    };
  }, []);

  async function handlePlay(speed: PlaybackSpeed) {
    setFallbackNotice(null);
    setActiveSpeed(speed);
    playedBySelfRef.current = true;

    const result = await playSampleAudio(text, speed, audioUrl ?? undefined);
    if (!result.ok) {
      setActiveSpeed(null);
      playedBySelfRef.current = false;
      setFallbackNotice(result.reasonVi);
      toast.info(result.reasonVi);
      return;
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    const estimatedMs = Math.max(1200, Math.min(6000, text.length * (speed === 'slow' ? 95 : 70)));
    timerRef.current = window.setTimeout(() => {
      setActiveSpeed(null);
      playedBySelfRef.current = false;
    }, estimatedMs);
  }

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size={compact ? 'sm' : 'default'}
          onClick={() => void handlePlay('normal')}
          aria-label={`${VI_COPY.lesson.playNormal}: ${text}`}
          className={cn(
            compact ? 'min-h-9 rounded-lg px-2.5 text-xs' : 'min-h-10 rounded-lg px-3.5 text-sm',
            activeSpeed === 'normal' && 'border-primary bg-secondary text-primary'
          )}
        >
          <Volume2 className="size-4" strokeWidth={1.75} aria-hidden="true" />
          <span>{compact ? '1.0x' : VI_COPY.lesson.playNormal}</span>
        </Button>

        {showSlow ? (
          <Button
            type="button"
            variant="ghost"
            size={compact ? 'sm' : 'default'}
            onClick={() => void handlePlay('slow')}
            aria-label={`${VI_COPY.lesson.playSlow}: ${text}`}
            className={cn(
              compact
                ? 'min-h-9 rounded-lg px-2.5 text-xs text-muted-foreground'
                : 'min-h-10 rounded-lg px-3 text-sm text-muted-foreground',
              activeSpeed === 'slow' && 'bg-secondary text-primary'
            )}
          >
            <Gauge className="size-4" strokeWidth={1.75} aria-hidden="true" />
            <span>{compact ? '0.75x' : VI_COPY.lesson.playSlow}</span>
          </Button>
        ) : null}
      </div>

      {fallbackNotice ? (
        <p className="text-xs leading-relaxed text-muted-foreground">{fallbackNotice}</p>
      ) : null}
    </div>
  );
}
