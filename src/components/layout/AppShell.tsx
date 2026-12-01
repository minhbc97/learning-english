'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpenText, Home, Layers, Map } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VI_COPY } from '@/copy/vi';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: ReactNode;
  wide?: boolean;
}

const NAV_ITEMS = [
  { href: '/', label: VI_COPY.nav.home, icon: Home },
  { href: '/roadmap', label: VI_COPY.nav.roadmap, icon: Map },
  { href: '/flashcards', label: VI_COPY.nav.flashcards, icon: Layers },
] as const;

function isRouteActive(pathname: string, href: string): boolean {
  if (href === '/') {
    return pathname === '/';
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({ children, wide = false }: AppShellProps) {
  const pathname = usePathname() ?? '/';

  return (
    <div className="flex min-h-[100dvh] flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div
          className={cn(
            'mx-auto flex h-16 w-full items-center justify-between px-4',
            wide ? 'max-w-4xl' : 'max-w-2xl'
          )}
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-accent-foreground">
              <BookOpenText className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="font-serif text-base font-medium tracking-tight text-foreground">
              {VI_COPY.app.name}
            </span>
          </Link>

          <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 sm:flex">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active = isRouteActive(pathname, href);
              return (
                <Button
                  key={href}
                  asChild
                  variant="ghost"
                  size="sm"
                  className={cn(
                    'min-h-9 rounded-md px-3 text-sm font-medium',
                    active
                      ? 'bg-muted text-foreground hover:bg-muted'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  )}
                >
                  <Link href={href} aria-current={active ? 'page' : undefined}>
                    <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>{label}</span>
                  </Link>
                </Button>
              );
            })}
          </nav>
        </div>
      </header>

      <main
        className={cn(
          'mx-auto w-full flex-1 px-4 pb-24 pt-6 sm:pb-12 sm:pt-8',
          wide ? 'max-w-4xl' : 'max-w-2xl'
        )}
      >
        {children}
      </main>

      <nav
        aria-label="Điều hướng di động"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm sm:hidden"
      >
        <div className="mx-auto grid max-w-2xl grid-cols-3 gap-1 px-2 py-1.5">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = isRouteActive(pathname, href);
            return (
              <Button
                key={href}
                asChild
                variant="ghost"
                className={cn(
                  'h-auto min-h-12 flex-col gap-1 rounded-lg px-2 py-1.5 text-xs font-medium',
                  active
                    ? 'bg-secondary text-primary hover:bg-secondary hover:text-primary'
                    : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
                )}
              >
                <Link href={href} aria-current={active ? 'page' : undefined}>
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
