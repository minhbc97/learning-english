'use client';

import { type FormEvent, useState } from 'react';
import { LogIn } from 'lucide-react';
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

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!username.trim() || !password || submitting) return;

    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as {
          error?: { message?: string };
        } | null;
        setError(body?.error?.message ?? VI_COPY.errors.invalidCredentials);
        setSubmitting(false);
        return;
      }

      const rawNext = new URLSearchParams(window.location.search).get('next');
      const target =
        rawNext && rawNext.startsWith('/') && !rawNext.startsWith('//') ? rawNext : '/';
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
            <LogIn className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground">{VI_COPY.app.name}</p>
            <CardTitle className="font-serif text-2xl font-normal tracking-tight text-foreground">
              {VI_COPY.login.title}
            </CardTitle>
            <CardDescription className="text-sm leading-relaxed text-muted-foreground">
              {VI_COPY.login.subtitle}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="login-username" className="text-xs font-medium text-foreground">
                {VI_COPY.login.usernameLabel}
              </label>
              <Input
                id="login-username"
                type="text"
                autoComplete="username"
                autoCapitalize="none"
                autoCorrect="off"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder={VI_COPY.login.usernamePlaceholder}
                disabled={submitting}
                className="min-h-11 touch-manipulation bg-background text-base sm:text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-password" className="text-xs font-medium text-foreground">
                {VI_COPY.login.passwordLabel}
              </label>
              <Input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={VI_COPY.login.passwordPlaceholder}
                aria-invalid={error ? true : undefined}
                disabled={submitting}
                className="min-h-11 touch-manipulation bg-background text-base sm:text-sm"
              />
            </div>

            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}

            <Button
              type="submit"
              disabled={submitting || !username.trim() || !password}
              className="min-h-11 w-full touch-manipulation active:scale-[0.99]"
            >
              <span className={submitting ? 'animate-pulse' : undefined}>
                {submitting ? VI_COPY.login.submitting : VI_COPY.login.submit}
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
