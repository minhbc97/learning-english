import { cookies } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { LessonRunner } from '@/components/features/lesson/LessonRunner';
import { AppShell } from '@/components/layout/AppShell';
import { AUTH_CONFIG } from '@/config/constants';
import { NotFoundError } from '@/domain/errors';
import { getAuthProvider } from '@/providers/auth';
import { getAppServices } from '@/services';

export const dynamic = 'force-dynamic';

interface LessonPageProps {
  params: Promise<{ id: string }>;
}

export default async function LessonPage({ params }: LessonPageProps) {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_CONFIG.SESSION_COOKIE_NAME)?.value;
  const auth = getAuthProvider();
  const user = await auth.getCurrentUser(token);
  if (!user) {
    redirect(auth.getLoginPath());
  }

  const { id } = await params;
  const services = await getAppServices();

  let detail;
  try {
    detail = await services.lessonService.getLessonDetail(user.id, id);
  } catch (err) {
    if (err instanceof NotFoundError) {
      notFound();
    }
    throw err;
  }

  const ipaFocusSounds =
    detail.lesson.kind === 'lesson' && detail.lesson.ipaFocusSymbols?.length
      ? services.contentRepo.getIpaSoundsBySymbols(detail.lesson.ipaFocusSymbols)
      : [];

  return (
    <AppShell
      userDisplayName={user.displayName}
      showLogout={auth.isEnabled()}
      loginPath={auth.getLoginPath()}
    >
      <LessonRunner
        lesson={detail.lesson}
        initialProgress={detail.progress}
        initialTutorMessages={detail.tutorMessages}
        ipaFocusSounds={ipaFocusSounds}
      />
    </AppShell>
  );
}
