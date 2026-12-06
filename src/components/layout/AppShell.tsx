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
  wide = false,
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
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
        <div className={cn('mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-2 px-4 sm:px-6 lg:h-16 lg:px-8', wide ? 'lg:max-w-7xl' : 'lg:max-w-6xl')}>
          <div className="flex min-w-0 items-center gap-4 lg:gap-6">
          <Link
            href="/"
            className="flex min-w-0 touch-manipulation items-center gap-2.5 rounded-lg py-1 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <LinkPendingBar />
            <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <BookOpenText className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="truncate text-sm font-semibold tracking-tight text-foreground">
              {VI_COPY.app.name}
            </span>
          </Link>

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
                      'min-h-9 touch-manipulation px-3 text-sm font-medium',
                      active
                        ? 'bg-accent text-accent-foreground hover:bg-accent'
                        : 'text-muted-foreground hover:bg-transparent hover:text-foreground'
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
          </div>

          <div className="flex shrink-0 items-center gap-1.5">


            {showLogout ? (
              <div className="flex items-center gap-1.5 pl-1">
                {userDisplayName ? (
                  <span className="hidden items-center gap-1.5 px-1 text-xs text-muted-foreground sm:inline-flex">
                    <User className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span className="max-w-24 truncate font-medium text-foreground">
                      {userDisplayName}
                    </span>
                  </span>
                ) : null}
                {userDisplayName ? (
                  <span aria-hidden="true" className="hidden h-5 w-px bg-border sm:block" />
                ) : null}
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={loggingOut}
                  onClick={() => void handleLogout()}
                  aria-label={VI_COPY.login.logout}
                  className="min-h-9 touch-manipulation px-3 text-xs text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  <LogOut className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  <span className="hidden md:inline">{VI_COPY.login.logout}</span>
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <main className={cn('mx-auto w-full max-w-5xl flex-1 px-4 pb-28 pt-6 sm:px-6 sm:pb-16 sm:pt-10 lg:px-8', wide ? 'lg:max-w-7xl' : 'lg:max-w-6xl')}>
        {children}
      </main>

      <nav
        aria-label="Điều hướng di động"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md sm:hidden"
      >
        <div className="mx-auto grid max-w-2xl grid-cols-3">
          {NAV_ITEMS.map((item) => {
            const { href, label, icon: Icon } = item;
            const active = isRouteActive(pathname, item);
            return (
              <Button
                key={href}
                asChild
                variant="ghost"
                className={cn(
                  'relative h-auto min-h-14 touch-manipulation flex-col gap-1 rounded-none px-2 py-2 text-[11px] font-medium hover:bg-transparent active:scale-[0.98]',
                  active
                    ? 'text-primary before:absolute before:inset-x-8 before:top-0 before:h-0.5 before:rounded-full before:bg-primary hover:text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Link href={href} aria-current={active ? 'page' : undefined}>
                  <LinkPendingBar />
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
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
