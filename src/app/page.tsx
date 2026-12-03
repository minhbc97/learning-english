import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Layers,
  Map,
  Tag,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LinkPendingBar } from '@/components/ui/link-pending';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { AUTH_CONFIG } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import { getAuthProvider } from '@/providers/auth';
import { getAppServices } from '@/services';

export const dynamic = 'force-dynamic';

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

  const dueCardsCard = (
    <Card className="border-border bg-card shadow-xs">
      <CardContent
        className={
          recommended
            ? 'flex flex-col gap-4 py-1 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start'
            : 'flex flex-col gap-4 py-1 sm:flex-row sm:items-center sm:justify-between'
        }
      >
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-accent-foreground">
            {summary.dueCardsCount > 0 || summary.totalCardsCount === 0 ? (
              <Layers className="size-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <CheckCircle2 className="size-5 text-success" strokeWidth={1.75} aria-hidden="true" />
            )}
          </span>
          <div className="space-y-1">
            <p className="text-sm font-medium text-foreground">
              {summary.dueCardsCount > 0
                ? VI_COPY.home.dueCardsTitle(summary.dueCardsCount)
                : summary.totalCardsCount > 0
                  ? VI_COPY.home.allCardsCaughtUp
                  : VI_COPY.home.noCardsYet}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {summary.totalCardsCount > 0
                ? VI_COPY.home.cardsTotalHint(summary.totalCardsCount)
                : VI_COPY.home.noCardsYetHint}
            </p>
          </div>
        </div>

        <Button
          asChild
          variant={summary.dueCardsCount > 0 ? 'secondary' : 'outline'}
          className="min-h-11 shrink-0 touch-manipulation active:scale-[0.99]"
        >
          <Link href="/flashcards">
            <LinkPendingBar />
            <span>
              {summary.dueCardsCount > 0
                ? VI_COPY.home.dueCardsCta(summary.dueCardsCount)
                : VI_COPY.lesson.goToFlashcards}
            </span>
          </Link>
        </Button>
      </CardContent>
    </Card>
  );

  const stageProgressCard = (
    <Card className="border-border bg-secondary/50 shadow-xs">
      <CardHeader className="gap-1.5">
        <p className="text-xs font-medium text-muted-foreground">
          {VI_COPY.home.stageProgressLabel}
        </p>
        <CardTitle className="font-serif text-lg font-normal leading-snug text-foreground">
          {summary.activeStage?.titleVi ?? VI_COPY.roadmap.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              <strong className="font-medium text-foreground">
                {summary.completedLessonsCount}/{summary.totalStageLessons}
              </strong>{' '}
              bài đã xong
            </span>
            <span className="font-mono">{stagePercent}%</span>
          </div>
          <Progress
            value={stagePercent}
            aria-label={summary.activeStage?.titleVi ?? VI_COPY.home.stageProgressLabel}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs">
            <CalendarDays className="size-3.5 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <span className="text-muted-foreground">{VI_COPY.home.studyDaysLabel}:</span>
            <strong className="font-semibold text-foreground">{summary.studyDaysCount} ngày</strong>
          </div>

          <Button
            asChild
            variant="ghost"
            size="sm"
            className="min-h-9 touch-manipulation text-xs text-primary active:scale-[0.98]"
          >
            <Link href="/roadmap">
              <LinkPendingBar />
              <Map className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>{VI_COPY.home.viewRoadmap}</span>
            </Link>
          </Button>
        </div>

        <Separator />

        <p className="text-xs leading-relaxed text-muted-foreground">{VI_COPY.home.gentleNote}</p>
      </CardContent>
    </Card>
  );

  return (
    <AppShell
      userDisplayName={user.displayName}
      showLogout={auth.isEnabled()}
      loginPath={auth.getLoginPath()}
    >
      <div className="space-y-6">
        <section className="space-y-1.5">
          <h1 className="font-serif text-3xl font-normal tracking-tight text-foreground">
            Chào {user.displayName}, hôm nay học một chút nhé.
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">{VI_COPY.app.tagline}</p>
        </section>

        {recommended ? (
          <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <Card className="min-w-0 border-border bg-card shadow-xs lg:col-span-7">
              <CardHeader className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge className="rounded-full bg-primary/10 px-3 py-1 font-medium text-accent-foreground">
                    {VI_COPY.home.dailyCardEyebrow}
                  </Badge>
                  <div className="flex items-center gap-1.5">
                    <Badge variant="secondary" className="rounded-full font-normal">
                      {recommended.unitLabel}
                    </Badge>
                    <Badge variant="outline" className="rounded-full font-mono text-xs">
                      {recommended.cefrLevel}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <CardTitle className="font-serif text-2xl font-normal leading-snug tracking-tight text-foreground">
                    {recommended.titleVi}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                    {recommended.subtitleVi}
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span className="inline-flex max-w-full items-start gap-1.5 rounded-lg bg-secondary px-3 py-1.5 leading-snug text-secondary-foreground">
                    <Clock className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span className="min-w-0 break-words">{VI_COPY.home.lessonMinutes(recommended.estimatedMinutes)}</span>
                  </span>
                  <span className="inline-flex max-w-full items-start gap-1.5 rounded-lg bg-secondary px-3 py-1.5 leading-snug text-secondary-foreground">
                    <BookOpen className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span className="min-w-0 break-words">{recommended.grammarFocusEn}</span>
                  </span>
                  <span className="inline-flex max-w-full items-start gap-1.5 rounded-lg bg-secondary px-3 py-1.5 leading-snug text-secondary-foreground">
                    <Tag className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span className="min-w-0 break-words">{recommended.vocabTopicEn}</span>
                  </span>
                </div>
              </CardContent>

              <CardFooter>
                <Button
                  asChild
                  className="min-h-11 w-full touch-manipulation active:scale-[0.99] sm:w-auto sm:px-6"
                >
                  <Link href={`/lessons/${encodeURIComponent(recommended.id)}`}>
                    <LinkPendingBar />
                    <span>{lessonCtaLabel}</span>
                    <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>

            <div className="min-w-0 space-y-6 lg:col-span-5">
              {dueCardsCard}
              {stageProgressCard}
            </div>
          </div>
        ) : (
          <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
            {dueCardsCard}
            {stageProgressCard}
          </div>
        )}
      </div>
    </AppShell>
  );
}
