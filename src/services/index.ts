import { getEnv } from '@/config/env';
import { getReadyDb, type AppDb } from '@/db';
import { getAiProvider, type AiTutorProvider } from '@/providers/ai';
import { parseConfiguredAccounts } from '@/providers/auth/accounts';
import { createAiUsageRepository } from '@/repositories/aiUsageRepository';
import { contentRepository, type ContentRepository } from '@/repositories/contentRepository';
import { createFlashcardRepository } from '@/repositories/flashcardRepository';
import { createLessonProgressRepository } from '@/repositories/lessonProgressRepository';
import { createStudyLogRepository } from '@/repositories/studyLogRepository';
import { createTutorMessageRepository } from '@/repositories/tutorMessageRepository';
import { createUserRepository, type UserRepository } from '@/repositories/userRepository';
import { createAiService, type AiService } from './aiService';
import { createDashboardService, type DashboardService } from './dashboardService';
import { createFlashcardService, type FlashcardService } from './flashcardService';
import { createLessonService, type LessonService } from './lessonService';

export interface AppServicesOverrides {
  contentRepo?: ContentRepository;
  aiProvider?: AiTutorProvider;
}

export interface AppServices {
  userRepo: UserRepository;
  contentRepo: ContentRepository;
  lessonService: LessonService;
  flashcardService: FlashcardService;
  dashboardService: DashboardService;
  aiService: AiService;
}

let usersBootstrappedKey: string | null = null;
let usersBootstrappedPromise: Promise<void> | null = null;

export function createAppServices(db: AppDb, overrides?: AppServicesOverrides): AppServices {
  const userRepo = createUserRepository(db);
  const progressRepo = createLessonProgressRepository(db);
  const flashcardRepo = createFlashcardRepository(db);
  const studyLogRepo = createStudyLogRepository(db);
  const tutorMessageRepo = createTutorMessageRepository(db);
  const aiUsageRepo = createAiUsageRepository(db);
  const contentRepo = overrides?.contentRepo ?? contentRepository;
  const aiProvider = overrides?.aiProvider ?? getAiProvider();

  const lessonService = createLessonService({
    contentRepo,
    userRepo,
    progressRepo,
    flashcardRepo,
    studyLogRepo,
    tutorMessageRepo,
  });

  const flashcardService = createFlashcardService({
    userRepo,
    flashcardRepo,
    studyLogRepo,
  });

  const dashboardService = createDashboardService({
    contentRepo,
    progressRepo,
    flashcardRepo,
    studyLogRepo,
  });

  const aiService = createAiService({
    aiProvider,
    aiUsageRepo,
    contentRepo,
    userRepo,
    tutorMessageRepo,
    flashcardRepo,
    studyLogRepo,
  });

  return {
    userRepo,
    contentRepo,
    lessonService,
    flashcardService,
    dashboardService,
    aiService,
  };
}

export async function getAppServices(overrides?: AppServicesOverrides): Promise<AppServices> {
  const db = await getReadyDb();
  const services = createAppServices(db, overrides);
  const env = getEnv();
  const bootstrapKey = `${env.DATABASE_URL}|${env.AUTH_ACCOUNTS}`;

  // Bootstrap owner & configured accounts once per serverless instance instead of every request
  if (usersBootstrappedKey !== bootstrapKey || !usersBootstrappedPromise) {
    usersBootstrappedKey = bootstrapKey;
    const configuredAccounts = parseConfiguredAccounts(env.AUTH_ACCOUNTS);
    usersBootstrappedPromise = (async () => {
      await services.userRepo.ensureOwnerUser();
      if (configuredAccounts.length > 0) {
        await services.userRepo.syncConfiguredAccounts(configuredAccounts);
      }
    })().catch((err) => {
      usersBootstrappedKey = null;
      usersBootstrappedPromise = null;
      throw err;
    });
  }

  await usersBootstrappedPromise;
  return services;
}

export * from './lessonService';
export * from './flashcardService';
export * from './dashboardService';
export * from './aiService';
