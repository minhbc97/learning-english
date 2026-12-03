import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ArrowRight, BookOpen, ChevronRight, Clock, Layers, Map, Tag } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { LinkPendingBar } from '@/components/ui/link-pending';
import { Progress } from '@/components/ui/progress';
import { AUTH_CONFIG } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import { getAuthProvider } from '@/providers/auth';
import { getAppServices } from '@/services';

export const dynamic = 'force-dynamic';

function StatTile({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="min-w-0 rounded-lg border border-border bg-card px-3 py-3 sm:px-4 sm:py-4">
      <p className="text-xs leading-snug text-muted-foreground">{label}</p>
      <p className="mt-1 text-xl font-semibold tabular-nums tracking-tight text-foreground sm:text-2xl">
        {value}
        {hint ? (
          <span className="ml-1 text-sm font-normal text-muted-foreground">{hint}</span>
        ) : null}
      </p>
    </div>
  );
}

function ShortcutRow({
  href,
  icon: Icon,
  title,
  detail,
}: {
  href: string;
  icon: typeof Map;
  title: string;
  detail: string;
}) {
  return (
    <Link
      href={href}
      className="group flex min-h-14 touch-manipulation items-center gap-3 px-4 py-3 transition-colors hover:bg-secondary/60 focus-visible:bg-secondary focus-visible:outline-none sm:px-5"
    >
      <LinkPendingBar />
      <Icon className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-foreground">{title}</span>
        <span className="block truncate text-xs text-muted-foreground">{detail}</span>
      </span>
      <ChevronRight
        className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </Link>
  );
}

export default async function HomePage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_CONFIG.SESSION_COOKIE_NAME)?.value;
  const auth = getAuthProvider();
  const user = await auth.getCurrentUser(token);
  if (!user) {
    redirect(auth.getLoginPath());
  }

  const services = await getAppServices();
  const summary = await services.dashboardService.getDashboardSummary(user.id);

  const recommended = summary.recommendedLesson;
  const lessonCtaLabel =
    summary.recommendedStatus === 'in_progress'
      ? VI_COPY.home.continueLesson
      : summary.recommendedStatus === 'completed'
        ? VI_COPY.home.reviewLesson
        : VI_COPY.home.startLesson;

  const stagePercent =
    summary.totalStageLessons > 0
      ? Math.round((summary.completedLessonsCount / summary.totalStageLessons) * 100)
      : 0;
  const stageTitle = summary.activeStage?.titleVi ?? VI_COPY.roadmap.title;

  const cardsDetail =
    summary.dueCardsCount > 0
      ? VI_COPY.home.dueCardsTitle(summary.dueCardsCount)
      : summary.totalCardsCount > 0
        ? VI_COPY.home.allCardsCaughtUp
        : VI_COPY.home.noCardsYetHint;

  return (
    <AppShell
      userDisplayName={user.displayName}
      showLogout={auth.isEnabled()}
      loginPath={auth.getLoginPath()}
    >
      <div className="space-y-8">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {VI_COPY.home.greeting(user.displayName)}
          </h1>
          <p className="text-sm text-muted-foreground">{VI_COPY.app.tagline}</p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <section className="min-w-0 lg:col-span-3" aria-labelledby="today-lesson">
            <Card className="h-full gap-0 py-0">
              <CardContent className="flex h-full flex-col gap-5 px-5 py-6 sm:px-7 sm:py-7">
                {recommended ? (
                  <>
                    <div className="space-y-3">
                      <p className="text-xs font-medium uppercase tracking-wider text-primary">
                        {VI_COPY.home.dailyCardEyebrow}
                      </p>
                      <h2
                        id="today-lesson"
                        className="text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl"
                      >
                        {recommended.titleVi}
                      </h2>
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                        <span className="font-medium text-foreground">{recommended.unitLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{recommended.cefrLevel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                          {VI_COPY.home.lessonMinutes(recommended.estimatedMinutes)}
                        </span>
                      </p>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {recommended.subtitleVi}
                      </p>
                    </div>

                    <ul className="space-y-2 border-t border-border pt-4 text-sm text-secondary-foreground">
                      <li className="flex items-start gap-2.5">
                        <BookOpen
                          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 break-words">{recommended.grammarFocusEn}</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Tag
                          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 break-words">{recommended.vocabTopicEn}</span>
                      </li>
                    </ul>

                    <Button
                      asChild
                      size="lg"
                      className="mt-auto min-h-12 w-full touch-manipulation text-base active:scale-[0.99] sm:w-auto sm:self-start sm:px-7"
                    >
                      <Link href={`/lessons/${encodeURIComponent(recommended.id)}`}>
                        <LinkPendingBar />
                        <span>{lessonCtaLabel}</span>
                        <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    </Button>
                  </>
                ) : (
                  <div className="space-y-2">
                    <h2 id="today-lesson" className="text-xl font-semibold tracking-tight text-foreground">
                      {VI_COPY.home.noLessonTitle}
                    </h2>
                    <p className="text-sm text-muted-foreground">{VI_COPY.home.noLessonHint}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </section>

          <div className="min-w-0 space-y-6 lg:col-span-2">
            <section className="grid grid-cols-3 gap-2 sm:gap-3" aria-label="Thống kê">
              <StatTile label={VI_COPY.home.statDueCards} value={String(summary.dueCardsCount)} />
              <StatTile
                label={VI_COPY.home.statLessonsDone}
                value={String(summary.completedLessonsCount)}
                hint={`/${summary.totalStageLessons}`}
              />
              <StatTile label={VI_COPY.home.statStudyDays} value={String(summary.studyDaysCount)} />
            </section>

            <section className="space-y-2.5" aria-labelledby="stage-progress">
              <div className="flex items-baseline justify-between gap-3">
                <h2 id="stage-progress" className="text-xs font-medium text-muted-foreground">
                  {VI_COPY.home.stageProgressLabel}
                </h2>
                <span className="font-mono text-xs text-muted-foreground">{stagePercent}%</span>
              </div>
              <p className="text-sm font-medium leading-snug text-foreground">{stageTitle}</p>
              <Progress value={stagePercent} aria-label={stageTitle} className="h-1.5" />
            </section>

            <nav
              aria-label={VI_COPY.home.shortcutsLabel}
              className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card"
            >
              <ShortcutRow
                href="/flashcards"
                icon={Layers}
                title={VI_COPY.home.reviewCardsRow}
                detail={cardsDetail}
              />
              <ShortcutRow
                href="/roadmap"
                icon={Map}
                title={VI_COPY.home.viewRoadmap}
                detail={stageTitle}
              />
            </nav>

            <p className="text-xs leading-relaxed text-muted-foreground">{VI_COPY.home.gentleNote}</p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
