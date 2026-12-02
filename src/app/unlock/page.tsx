'use client';

import { type FormEvent, useState } from 'react';
import { Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { VI_COPY } from '@/copy/vi';

export default function UnlockPage() {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!passcode.trim() || submitting) return;

    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/auth/unlock', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as {
          error?: { message?: string };
        } | null;
        setError(body?.error?.message ?? VI_COPY.errors.invalidPasscode);
        setSubmitting(false);
        return;
      }

      const rawNext = new URLSearchParams(window.location.search).get('next');
      const target =
        rawNext && rawNext.startsWith('/') && !rawNext.startsWith('//') ? rawNext : '/';
      // Single clean navigation (keeps spinner active until destination renders)
      window.location.assign(target);
    } catch {
      setError(VI_COPY.errors.internal);
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-background px-4 py-8">
      <Card className="w-full max-w-sm border-border bg-card shadow-xs">
        <CardHeader className="space-y-3">
          <div className="flex size-11 items-center justify-center rounded-full bg-secondary text-accent-foreground">
            <Lock className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground">{VI_COPY.app.name}</p>
            <CardTitle className="font-serif text-2xl font-normal tracking-tight text-foreground">
              {VI_COPY.unlock.title}
            </CardTitle>
            <CardDescription className="text-sm leading-relaxed text-muted-foreground">
              {VI_COPY.unlock.subtitle}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="password"
                autoComplete="current-password"
                value={passcode}
                onChange={(event) => setPasscode(event.target.value)}
                placeholder={VI_COPY.unlock.placeholder}
                aria-label={VI_COPY.unlock.title}
                aria-invalid={error ? true : undefined}
                disabled={submitting}
                className="min-h-11 touch-manipulation bg-background text-base sm:text-sm"
              />
              {error ? (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              disabled={submitting || !passcode.trim()}
              className="min-h-11 w-full touch-manipulation active:scale-[0.99]"
            >
              <span className={submitting ? 'animate-pulse' : undefined}>
                {submitting ? VI_COPY.unlock.submitting : VI_COPY.unlock.submit}
              </span>
            </Button>

            {submitting ? (
              <div aria-live="polite" className="space-y-2 pt-1">
                <Skeleton className="h-2 w-full rounded-full" />
              </div>
            ) : null}
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
