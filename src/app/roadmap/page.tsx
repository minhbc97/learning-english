import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  Circle,
  CircleDot,
  Clock,
  GraduationCap,
  Volume2,
} from 'lucide-react';
import { IpaSoundBoard } from '@/components/features/ipa/IpaSoundBoard';
import { AppShell } from '@/components/layout/AppShell';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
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
import { cn } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function RoadmapPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_CONFIG.SESSION_COOKIE_NAME)?.value;
  const auth = getAuthProvider();
  const user = await auth.getCurrentUser(token);
  if (!user) {
    redirect(auth.getLoginPath());
  }

  const services = await getAppServices();
  const stages = services.contentRepo.listStages();
  const topics = services.contentRepo.listVocabTopics();
  const ipaSounds = services.contentRepo.listIpaSounds();
  const stage0VideoUrl = stages.find((s) => s.referenceVideoUrl)?.referenceVideoUrl;
  const lessonsWithProgress = await services.lessonService.listLessonsWithProgress(user.id);

  const progressMap = new Map(
    lessonsWithProgress.map((entry) => [entry.lesson.id, entry])
  );

  return (
    <AppShell
      wide
      userDisplayName={user.displayName}
      showLogout={auth.isEnabled()}
      loginPath={auth.getLoginPath()}
    >
      <div className="space-y-8">
        <section className="space-y-2">
          <h1 className="font-serif text-3xl font-normal tracking-tight text-foreground">
            {VI_COPY.roadmap.title}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {VI_COPY.roadmap.subtitle}
          </p>
        </section>

        <section>
          <details className="group rounded-xl border border-border bg-card shadow-xs">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Volume2 className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-serif text-base font-normal leading-snug text-foreground sm:text-lg">
                    Bảng 44 âm IPA · tra nhanh bất cứ lúc nào
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    Bấm vào bất kỳ âm nào để nghe mẫu, xem khẩu hình miệng và mẹo tránh lỗi người Việt
                  </p>
                </div>
              </div>
              <ChevronDown
                className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </summary>

            <div className="border-t border-border p-4 sm:p-6">
              <IpaSoundBoard
                sounds={ipaSounds}
                mode="full"
                titleVi="Bảng phiên âm quốc tế IPA (44 âm)"
                subtitleVi="12 nguyên âm đơn · 8 nguyên âm đôi · 24 phụ âm — chạm vào ký hiệu để nghe ngay."
                referenceVideoUrl={stage0VideoUrl}
              />
            </div>
          </details>
        </section>

        <div className="space-y-8">
          {stages.map((stage) => {
            const isReady = stage.status === 'ready';
            const completedInStage = isReady
              ? stage.lessons.filter(
                  (lesson) => progressMap.get(lesson.id)?.status === 'completed'
                ).length
              : 0;
            const stagePercent =
              isReady && stage.lessons.length > 0
                ? Math.round((completedInStage / stage.lessons.length) * 100)
                : 0;

            return (
              <section key={stage.id} className="space-y-4">
                <Card className="border-border bg-card shadow-xs">
                  <CardHeader className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant={isReady ? 'default' : 'secondary'}
                          className="rounded-full font-normal"
                        >
                          {isReady ? VI_COPY.roadmap.statusReady : VI_COPY.roadmap.statusComingSoon}
                        </Badge>
                        <Badge variant="outline" className="rounded-full font-mono text-xs">
                          {stage.cefrRange}
                        </Badge>
                        <Badge variant="secondary" className="rounded-full text-xs font-normal">
                          {stage.toeicRange}
                        </Badge>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <GraduationCap className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                        <span>{stage.referenceBook}</span>
                      </span>
                    </div>

                    <div className="space-y-1">
                      <CardTitle className="font-serif text-2xl font-normal tracking-tight text-foreground">
                        {stage.titleVi}
                      </CardTitle>
                      <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                        {stage.descriptionVi}
                      </CardDescription>
                    </div>

                    {isReady ? (
                      <div className="space-y-1.5 pt-1">
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Tiến độ chặng này</span>
                          <span className="font-mono">
                            {completedInStage}/{stage.lessons.length} bài ({stagePercent}%)
                          </span>
                        </div>
                        <Progress value={stagePercent} aria-label={stage.titleVi} />
                      </div>
                    ) : null}
                  </CardHeader>

                  <CardContent>
                    <div className="grid min-w-0 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                      {stage.lessons.map((lesson) => {
                        const progressEntry = progressMap.get(lesson.id);
                        const status = progressEntry?.status ?? 'not_started';
                        const currentStep = progressEntry?.currentStep ?? 1;
                        const miniCheckScore = progressEntry?.progress?.miniCheckScore ?? null;

                        if (!isReady) {
                          return (
                            <div
                              key={lesson.id}
                              className="flex min-w-0 flex-col justify-between gap-2 overflow-hidden rounded-xl border border-border bg-secondary/40 p-4"
                            >
                              <div className="min-w-0 space-y-1.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <Badge
                                    variant="outline"
                                    className="rounded-full bg-background font-mono text-xs"
                                  >
                                    {lesson.unitLabel}
                                  </Badge>
                                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                                    <Clock className="size-3" strokeWidth={1.75} aria-hidden="true" />
                                    <span>{VI_COPY.roadmap.statusComingSoon}</span>
                                  </span>
                                </div>
                                <p className="text-sm font-medium leading-snug text-foreground">
                                  {lesson.titleVi}
                                </p>
                              </div>
                              <p className="truncate text-xs text-muted-foreground">
                                {lesson.grammarFocusEn} · {lesson.vocabTopicEn}
                              </p>
                            </div>
                          );
                        }

                        return (
                          <Link
                            key={lesson.id}
                            href={`/lessons/${encodeURIComponent(lesson.id)}`}
                            className={cn(
                              'group flex min-w-0 touch-manipulation flex-col justify-between gap-3 overflow-hidden rounded-xl border border-border bg-background p-4 transition hover:border-primary/50 hover:bg-secondary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                              status === 'completed' && 'bg-secondary/30'
                            )}
                          >
                            <LinkPendingBar />
                            <div className="min-w-0 space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <Badge variant="secondary" className="rounded-full font-mono text-xs">
                                  {lesson.unitLabel}
                                </Badge>

                                <span
                                  className={cn(
                                    'inline-flex shrink-0 items-center gap-1 text-xs font-medium',
                                    status === 'completed' && 'text-success',
                                    status === 'in_progress' && 'text-primary',
                                    status === 'not_started' && 'text-muted-foreground'
                                  )}
                                >
                                  {status === 'completed' ? (
                                    <CheckCircle2
                                      className="size-3.5"
                                      strokeWidth={1.75}
                                      aria-hidden="true"
                                    />
                                  ) : status === 'in_progress' ? (
                                    <CircleDot
                                      className="size-3.5"
                                      strokeWidth={1.75}
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <Circle
                                      className="size-3.5"
                                      strokeWidth={1.75}
                                      aria-hidden="true"
                                    />
                                  )}
                                  <span>
                                    {status === 'completed'
                                      ? miniCheckScore !== null
                                        ? `${VI_COPY.roadmap.lessonDone} · ${miniCheckScore}/100`
                                        : VI_COPY.roadmap.lessonDone
                                      : status === 'in_progress'
                                        ? VI_COPY.roadmap.lessonInProgress(currentStep)
                                        : VI_COPY.roadmap.lessonNotStarted}
                                  </span>
                                </span>
                              </div>

                              <p className="text-base font-medium leading-snug text-foreground">
                                {lesson.titleVi}
                              </p>
                            </div>

                            <div className="flex min-w-0 items-center justify-between gap-2 text-xs text-muted-foreground">
                              <span className="min-w-0 flex-1 truncate">
                                {lesson.grammarFocusEn} · {lesson.vocabTopicEn}
                              </span>
                              <ArrowRight
                                className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </section>
            );
          })}
        </div>

        <Separator />

        <section>
          <details className="group rounded-xl border border-border bg-card shadow-xs">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-6 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-accent-foreground">
                  <BookMarked className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-serif text-lg font-normal text-foreground">
                    {VI_COPY.roadmap.topicsTitle}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Tổng cộng {topics.length} chủ đề phân bổ xuyên suốt {stages.length} chặng học
                  </p>
                </div>
              </div>
              <ChevronDown
                className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </summary>

            <div className="space-y-6 border-t border-border px-6 py-5">
              {stages.map((stage) => {
                const stageTopics = topics.filter((topic) => topic.stageId === stage.id);
                if (stageTopics.length === 0) return null;

                return (
                  <div key={stage.id} className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif text-base font-normal text-foreground">
                        {stage.titleVi}
                      </h3>
                      <Badge variant="secondary" className="rounded-full font-mono text-xs">
                        {stageTopics.length} chủ đề
                      </Badge>
                    </div>

                    <div className="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                      {stageTopics.map((topic) => (
                        <div
                          key={topic.number}
                          className="min-w-0 rounded-lg border border-border bg-background p-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs text-primary">
                              #{String(topic.number).padStart(2, '0')}
                            </span>
                            <Badge variant="outline" className="rounded-full font-mono text-xs">
                              {topic.cefrLevel}
                            </Badge>
                          </div>
                          <p className="mt-1 text-sm font-medium text-foreground">{topic.nameEn}</p>
                          <p className="text-xs text-muted-foreground">{topic.nameVi}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </details>
        </section>
      </div>
    </AppShell>
  );
}
