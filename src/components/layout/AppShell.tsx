'use client';

import { type ReactNode, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpenText, Home, Layers, LogOut, Map, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LinkPendingBar } from '@/components/ui/link-pending';
import { VI_COPY } from '@/copy/vi';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: ReactNode;
  wide?: boolean;
  userDisplayName?: string;
  showLogout?: boolean;
  loginPath?: '/login' | '/unlock';
}

const NAV_ITEMS = [
  { href: '/', label: VI_COPY.nav.home, icon: Home },
  { href: '/roadmap', label: VI_COPY.nav.roadmap, icon: Map, also: ['/lessons'] },
  { href: '/flashcards', label: VI_COPY.nav.flashcards, icon: Layers },
] as const;

function matchesRoute(pathname: string, href: string): boolean {
  if (href === '/') {
    return pathname === '/';
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function isRouteActive(pathname: string, item: (typeof NAV_ITEMS)[number]): boolean {
  const related: readonly string[] = 'also' in item ? item.also : [];
  return [item.href, ...related].some((href) => matchesRoute(pathname, href));
}

export function AppShell({
  children,
  userDisplayName,
  showLogout = false,
  loginPath = '/login',
}: AppShellProps) {
  const pathname = usePathname() ?? '/';
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      window.location.assign(loginPath);
    }
  }

  return (
    <div className="flex min-h-[100dvh] flex-col overflow-x-clip bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex min-w-0 touch-manipulation items-center gap-2.5 rounded-lg py-1 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <LinkPendingBar />
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-accent-foreground">
              <BookOpenText className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="truncate font-serif text-base font-medium tracking-tight text-foreground">
              {VI_COPY.app.name}
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1.5">
            <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 sm:flex">
              {NAV_ITEMS.map((item) => {
                const { href, label, icon: Icon } = item;
                const active = isRouteActive(pathname, item);
                return (
                  <Button
                    key={href}
                    asChild
                    variant="ghost"
                    size="sm"
                    className={cn(
                      'min-h-9 touch-manipulation rounded-md px-3 text-sm font-medium',
                      active
                        ? 'bg-muted text-foreground hover:bg-muted'
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                    )}
                  >
                    <Link href={href} aria-current={active ? 'page' : undefined}>
                      <LinkPendingBar />
                      <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>{label}</span>
                    </Link>
                  </Button>
                );
              })}
            </nav>

            {showLogout ? (
              <div className="flex items-center gap-1.5 pl-1">
                {userDisplayName ? (
                  <span className="hidden items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground sm:inline-flex">
                    <User className="size-3.5 text-primary" strokeWidth={1.75} aria-hidden="true" />
                    <span className="max-w-24 truncate font-medium text-foreground">
                      {userDisplayName}
                    </span>
                  </span>
                ) : null}
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={loggingOut}
                  onClick={() => void handleLogout()}
                  aria-label={VI_COPY.login.logout}
                  className="min-h-9 touch-manipulation rounded-md px-2.5 text-xs text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  <LogOut className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  <span className="hidden md:inline">{VI_COPY.login.logout}</span>
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-6 sm:px-6 sm:pb-12 sm:pt-8 lg:px-8">
        {children}
      </main>

      <nav
        aria-label="Điều hướng di động"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm sm:hidden"
      >
        <div className="mx-auto grid max-w-2xl grid-cols-3 gap-1 px-2 py-1.5">
          {NAV_ITEMS.map((item) => {
            const { href, label, icon: Icon } = item;
            const active = isRouteActive(pathname, item);
            return (
              <Button
                key={href}
                asChild
                variant="ghost"
                className={cn(
                  'h-auto min-h-12 touch-manipulation flex-col gap-1 rounded-lg px-2 py-1.5 text-xs font-medium active:scale-[0.98]',
                  active
                    ? 'bg-secondary text-primary hover:bg-secondary hover:text-primary'
                    : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
                )}
              >
                <Link href={href} aria-current={active ? 'page' : undefined}>
                  <LinkPendingBar />
                  <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              </Button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
