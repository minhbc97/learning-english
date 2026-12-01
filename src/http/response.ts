import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { VI_COPY } from '@/copy/vi';
import { AppError, type ErrorCode } from '@/domain/errors';

export interface ApiSuccessBody<T> {
  data: T;
}

export interface ApiErrorBody {
  error: {
    code: ErrorCode;
    message: string;
    details?: unknown;
  };
}

export function ok<T>(data: T, status = 200): NextResponse<ApiSuccessBody<T>> {
  return NextResponse.json({ data }, { status });
}

export function fail(err: unknown): NextResponse<ApiErrorBody> {
  if (err instanceof AppError) {
    return NextResponse.json(
      {
        error: {
          code: err.code,
          message: err.message,
          ...(err.details !== undefined ? { details: err.details } : {}),
        },
      },
      { status: err.statusCode },
    );
  }

  if (err instanceof ZodError) {
    return NextResponse.json(
      {
        error: {
          code: 'VALIDATION_ERROR',
          message: VI_COPY.errors.validation,
          details: err.flatten(),
        },
      },
      { status: 400 },
    );
  }

  console.error('[API] unhandled error:', err);
  return NextResponse.json(
    {
      error: {
        code: 'INTERNAL_ERROR',
        message: VI_COPY.errors.internal,
      },
    },
    { status: 500 },
  );
}
