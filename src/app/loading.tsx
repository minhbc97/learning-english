import { Skeleton } from '@/components/ui/skeleton';

export default function AppLoading() {
  return (
    <div className="min-h-[100dvh] bg-background">
      <div className="h-16 border-b border-border bg-background/95" />
      <main className="mx-auto w-full max-w-2xl space-y-6 px-4 pt-8">
        <div className="space-y-2">
          <Skeleton className="h-8 w-56 rounded-lg" />
          <Skeleton className="h-4 w-72 rounded-md" />
        </div>
        <Skeleton className="h-52 w-full rounded-xl" />
        <Skeleton className="h-28 w-full rounded-xl" />
      </main>
    </div>
  );
}
