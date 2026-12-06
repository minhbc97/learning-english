import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  CircleDot,
  Clock,
  GraduationCap,
  Lock,
  Volume2,
} from 'lucide-react';
import { IpaSoundBoard } from '@/components/features/ipa/IpaSoundBoard';
import { AppShell } from '@/components/layout/AppShell';
import { Badge } from '@/components/ui/badge';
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
      userDisplayName={user.displayName}
      showLogout={auth.isEnabled()}
      loginPath={auth.getLoginPath()}
    >
      <div className="space-y-10">
        <section className="space-y-2">
          <h1 className="text-2xl font-medium tracking-tight sm:text-3xl">
            {VI_COPY.roadmap.title}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {VI_COPY.roadmap.subtitle}
          </p>
        </section>

        <section>
          <details className="group rounded-xl border border-hairline bg-card">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Volume2 className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-base font-semibold leading-snug text-foreground sm:text-lg">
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

        <div className="space-y-6">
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
              <section
                key={stage.id}
                className="overflow-hidden rounded-xl border border-hairline bg-card"
                aria-labelledby={`stage-${stage.id}`}
              >
                <details className="group/stage" open={isReady}>
                <summary
                  className={cn(
                    'flex list-none flex-col gap-3 px-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-6',
                    isReady ? 'pointer-events-none' : 'cursor-pointer hover:bg-secondary/60'
                  )}
                  tabIndex={isReady ? -1 : undefined}
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{stage.cefrRange}</span>
                    <span aria-hidden="true">·</span>
                    <span>{stage.toeicRange}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex min-w-0 items-center gap-1">
                      <GraduationCap className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span className="min-w-0">{stage.referenceBook}</span>
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    {!isReady ? (
                      <Lock
                        className="mt-1 size-4 shrink-0 text-muted-foreground"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    ) : null}
                    <h2
                      id={`stage-${stage.id}`}
                      className="min-w-0 flex-1 text-xl font-medium leading-snug tracking-tight text-heading sm:text-2xl"
                    >
                      {stage.titleVi}
                    </h2>
                    {!isReady ? (
                      <span className="flex shrink-0 items-center gap-2 pt-1 text-xs text-muted-foreground">
                        <span className="hidden sm:inline">{VI_COPY.roadmap.statusComingSoon}</span>
                        <ChevronDown
                          className="size-4 transition-transform group-open/stage:rotate-180"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                    ) : null}
                  </div>
                  <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                    {stage.descriptionVi}
                  </p>
                  {isReady ? (
                    <div className="flex items-center gap-3 pt-1">
                      <Progress value={stagePercent} aria-label={stage.titleVi} className="h-1.5" />
                      <span className="shrink-0 font-mono text-xs text-muted-foreground">
                        {completedInStage}/{stage.lessons.length} bài
                      </span>
                    </div>
                  ) : null}
                </summary>

                <ol className="divide-y divide-border border-t border-border">
                  {stage.lessons.map((lesson) => {
                    const progressEntry = progressMap.get(lesson.id);
                    const status = progressEntry?.status ?? 'not_started';
                    const currentStep = progressEntry?.currentStep ?? 1;
                    const miniCheckScore = progressEntry?.progress?.miniCheckScore ?? null;

                    if (!isReady) {
                      return (
                        <li
                          key={lesson.id}
                          className="flex min-w-0 items-center gap-3 px-4 py-3.5 text-muted-foreground sm:px-5"
                        >
                          <Clock className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                          <span className="w-14 shrink-0 text-xs font-medium">{lesson.unitLabel}</span>
                          <span className="min-w-0 flex-1 truncate text-sm">{lesson.titleVi}</span>
                        </li>
                      );
                    }

                    const statusLabel =
                      status === 'completed'
                        ? miniCheckScore !== null
                          ? `${VI_COPY.roadmap.lessonDone} · ${miniCheckScore}/100`
                          : VI_COPY.roadmap.lessonDone
                        : status === 'in_progress'
                          ? VI_COPY.roadmap.lessonInProgress(currentStep)
                          : VI_COPY.roadmap.lessonNotStarted;

                    return (
                      <li key={lesson.id}>
                        <Link
                          href={`/lessons/${encodeURIComponent(lesson.id)}`}
                          className={cn(
                            'group flex min-h-16 min-w-0 touch-manipulation items-center gap-3 px-4 py-3.5 transition-colors hover:bg-secondary/60 focus-visible:bg-secondary focus-visible:outline-none sm:px-5',
                            status === 'in_progress' && 'bg-accent/60'
                          )}
                        >
                          <LinkPendingBar />
                          {status === 'completed' ? (
                            <CheckCircle2
                              className="size-5 shrink-0 text-success"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          ) : status === 'in_progress' ? (
                            <CircleDot
                              className="size-5 shrink-0 text-primary"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="size-5 shrink-0 text-hairline"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          )}
                          <span className="min-w-0 flex-1">
                            <span className="flex items-baseline gap-2">
                              <span className="shrink-0 text-xs font-medium text-muted-foreground">
                                {lesson.unitLabel}
                              </span>
                              <span className="sr-only">· {statusLabel}</span>
                            </span>
                            <span className="block text-sm font-medium leading-snug text-foreground sm:text-[15px]">
                              {lesson.titleVi}
                            </span>
                            <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                              {status === 'not_started'
                                ? `${lesson.grammarFocusEn} · ${lesson.vocabTopicEn}`
                                : statusLabel}
                            </span>
                          </span>
                          <ChevronRight
                            className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ol>
                </details>
              </section>
            );
          })}
        </div>

        <Separator />

        <section>
          <details className="group rounded-xl border border-hairline bg-card">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-6 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-accent-foreground">
                  <BookMarked className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-lg font-semibold text-foreground">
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
                      <h3 className="text-base font-semibold text-heading">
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
