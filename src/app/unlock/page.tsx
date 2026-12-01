'use client';

import { type FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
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
import { VI_COPY } from '@/copy/vi';

export default function UnlockPage() {
  const router = useRouter();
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
        return;
      }

      const rawNext = new URLSearchParams(window.location.search).get('next');
      const target =
        rawNext && rawNext.startsWith('/') && !rawNext.startsWith('//') ? rawNext : '/';
      router.replace(target);
      router.refresh();
    } catch {
      setError(VI_COPY.errors.internal);
    } finally {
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
                autoFocus
                className="min-h-11 bg-background"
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
              className="min-h-11 w-full"
            >
              {VI_COPY.unlock.submit}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
