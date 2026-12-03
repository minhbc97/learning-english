import { Skeleton } from '@/components/ui/skeleton';

export default function AppLoading() {
  return (
    <div className="flex min-h-[100dvh] flex-col overflow-x-clip bg-background">
      <div className="sticky top-0 z-30 border-b border-border bg-background/95">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Skeleton className="size-9 rounded-lg" />
            <Skeleton className="h-5 w-36 rounded-md" />
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <Skeleton className="h-8 w-20 rounded-md" />
            <Skeleton className="h-8 w-20 rounded-md" />
            <Skeleton className="h-8 w-20 rounded-md" />
          </div>
        </div>
      </div>

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 pb-24 pt-6 sm:px-6 sm:pb-12 sm:pt-8 lg:px-8">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64 rounded-lg" />
          <Skeleton className="h-4 w-96 max-w-full rounded-md" />
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 space-y-4 rounded-xl border border-border bg-card p-5 shadow-xs sm:p-6 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <Skeleton className="h-5 w-32 rounded-full" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
            <Skeleton className="h-7 w-3/4 rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-5/6 rounded-md" />
            <Skeleton className="mt-2 h-11 w-full rounded-lg sm:w-44" />
          </div>

          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="space-y-3 rounded-xl border border-border bg-card p-5 shadow-xs">
              <Skeleton className="h-5 w-44 rounded-md" />
              <Skeleton className="h-4 w-3/4 rounded-md" />
              <Skeleton className="h-10 w-36 rounded-lg" />
            </div>

            <div className="space-y-3 rounded-xl border border-border bg-card p-5 shadow-xs">
              <Skeleton className="h-5 w-44 rounded-md" />
              <Skeleton className="h-2.5 w-full rounded-full" />
              <div className="flex items-center justify-between gap-2 pt-1">
                <Skeleton className="h-7 w-36 rounded-full" />
                <Skeleton className="h-7 w-28 rounded-md" />
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] sm:hidden">
        <div className="mx-auto grid max-w-2xl grid-cols-3 gap-2 px-3 py-2">
          <Skeleton className="h-11 rounded-lg" />
          <Skeleton className="h-11 rounded-lg" />
          <Skeleton className="h-11 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
