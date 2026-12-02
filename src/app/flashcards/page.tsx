import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { FlashcardWorkspace } from '@/components/features/flashcards/FlashcardWorkspace';
import { AppShell } from '@/components/layout/AppShell';
import { AUTH_CONFIG } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import { getAuthProvider } from '@/providers/auth';
import { getAppServices } from '@/services';

export const dynamic = 'force-dynamic';

export default async function FlashcardsPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_CONFIG.SESSION_COOKIE_NAME)?.value;
  const auth = getAuthProvider();
  const user = await auth.getCurrentUser(token);
  if (!user) {
    redirect(auth.getLoginPath());
  }

  const services = await getAppServices();
  const [dueCards, allCards] = await Promise.all([
    services.flashcardService.listFlashcards(user.id, 'due'),
    services.flashcardService.listFlashcards(user.id, 'all'),
  ]);

  return (
    <AppShell
      userDisplayName={user.displayName}
      showLogout={auth.isEnabled()}
      loginPath={auth.getLoginPath()}
    >
      <div className="space-y-6">
        <section className="space-y-1.5">
          <h1 className="font-serif text-3xl font-normal tracking-tight text-foreground">
            {VI_COPY.nav.flashcards}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Ôn nhanh theo lịch lặp lại ngắt quãng SRS để nhớ từ lâu mà không cần học vẹt.
          </p>
        </section>

        <FlashcardWorkspace initialDueCards={dueCards} initialAllCards={allCards} />
      </div>
    </AppShell>
  );
}
