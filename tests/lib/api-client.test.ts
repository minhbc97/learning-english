import { afterEach, describe, expect, it, vi } from 'vitest';
import { VI_COPY } from '@/copy/vi';
import { ApiClientError, apiFetch } from '@/lib/api/client';

describe('apiFetch unified envelope client', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('unwraps { data } on 2xx responses', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ data: { ok: true, count: 5 } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    );

    const data = await apiFetch<{ ok: boolean; count: number }>('/api/dashboard');
    expect(data).toEqual({ ok: true, count: 5 });
  });

  it('throws ApiClientError with server code and Vietnamese message on non-2xx JSON errors', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          error: { code: 'AI_UNAVAILABLE', message: VI_COPY.errors.aiUnavailable },
        }),
        { status: 503, headers: { 'content-type': 'application/json' } }
      )
    );

    await expect(apiFetch('/api/ai/tutor', { method: 'POST' })).rejects.toMatchObject({
      name: 'ApiClientError',
      status: 503,
      code: 'AI_UNAVAILABLE',
      message: VI_COPY.errors.aiUnavailable,
    });
  });

  it('falls back cleanly to VI_COPY.errors.internal on non-JSON or network failures', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('Bad Gateway', { status: 502 })
    );

    await expect(apiFetch('/api/flashcards')).rejects.toBeInstanceOf(ApiClientError);
    await expect(apiFetch('/api/flashcards')).rejects.toMatchObject({
      status: 502,
      message: VI_COPY.errors.internal,
    });

    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(apiFetch('/api/flashcards')).rejects.toMatchObject({
      status: 0,
      message: VI_COPY.errors.internal,
    });
  });
});
