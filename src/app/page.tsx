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
      <p className="mt-1 text-xl font-medium tabular-nums tracking-tight text-heading sm:text-2xl">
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
      <div>
        <header className="relative isolate -mt-6 space-y-1 pt-6 pb-16 before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-accent before:[clip-path:polygon(0_0,100%_0,100%_calc(100%-22px),0_100%)] sm:-mt-10 sm:pt-10 lg:pt-12 lg:pb-28 lg:before:[clip-path:polygon(0_0,100%_0,100%_calc(100%-40px),0_100%)]">
          <h1 className="text-3xl font-medium tracking-tight sm:text-4xl lg:text-[44px] lg:leading-tight">
            {VI_COPY.home.greeting(user.displayName)}
          </h1>
          <p className="text-sm text-foreground lg:text-base">{VI_COPY.app.tagline}</p>
        </header>

        <div className="relative -mt-8 grid grid-cols-1 gap-6 lg:-mt-16 lg:grid-cols-12 lg:gap-8">
          <section className="flex min-w-0 flex-col gap-3 lg:col-span-7" aria-labelledby="today-lesson">
            <Card className="h-full gap-0 border-transparent bg-band py-0 text-band-foreground">
              <CardContent className="flex h-full flex-col gap-5 px-5 py-6 sm:px-7 sm:py-7">
                {recommended ? (
                  <>
                    <div className="space-y-3">
                      <p className="text-xs font-medium uppercase tracking-wider text-band-foreground/85">
                        {VI_COPY.home.dailyCardEyebrow}
                      </p>
                      <h2
                        id="today-lesson"
                        className="text-2xl font-medium leading-snug tracking-tight text-band-foreground sm:text-3xl lg:text-[32px]"
                      >
                        {recommended.titleVi}
                      </h2>
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-band-foreground/85">
                        <span className="font-medium text-band-foreground">{recommended.unitLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{recommended.cefrLevel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                          {VI_COPY.home.lessonMinutes(recommended.estimatedMinutes)}
                        </span>
                      </p>
                      <p className="text-sm leading-relaxed text-band-foreground/85">
                        {recommended.subtitleVi}
                      </p>
                    </div>

                    <ul className="space-y-2 border-t border-band-foreground/25 pt-4 text-sm text-band-foreground">
                      <li className="flex items-start gap-2.5">
                        <BookOpen
                          className="mt-0.5 size-4 shrink-0 text-band-foreground/85"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 break-words">{recommended.grammarFocusEn}</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Tag
                          className="mt-0.5 size-4 shrink-0 text-band-foreground/85"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 break-words">{recommended.vocabTopicEn}</span>
                      </li>
                    </ul>

                    <Button
                      asChild
                      size="lg"
                      variant="inverse"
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
                    <h2 id="today-lesson" className="text-xl font-medium tracking-tight text-band-foreground">
                      {VI_COPY.home.noLessonTitle}
                    </h2>
                    <p className="text-sm text-band-foreground/85">{VI_COPY.home.noLessonHint}</p>
                  </div>
                )}
              </CardContent>
            </Card>
            {summary.dueCardsCount > 0 ? (
              <Link
                href="/flashcards"
                className="group inline-flex min-h-11 touch-manipulation items-center gap-1.5 self-start text-[15px] font-medium text-primary hover:underline underline-offset-4"
              >
                <LinkPendingBar />
                <span>{VI_COPY.home.dueCardsCta(summary.dueCardsCount)}</span>
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            ) : null}
          </section>

          <div className="min-w-0 space-y-6 lg:col-span-5">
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
              className="divide-y divide-border overflow-hidden rounded-xl border border-hairline bg-card"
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
