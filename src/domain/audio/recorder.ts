import { AUDIO_LIMITS } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';

export type RecordingGuardResult = { ok: true } | { ok: false; reasonVi: string };

export function pickSupportedAudioMimeType(
  isSupported: (mime: string) => boolean,
): string | null {
  for (const mime of AUDIO_LIMITS.RECORDER_MIME_PRIORITY) {
    if (isSupported(mime)) {
      return mime;
    }
  }
  return null;
}

export function validateRecordingGuard(
  durationMs: number,
  sizeBytes: number,
): RecordingGuardResult {
  if (!Number.isFinite(sizeBytes) || sizeBytes <= 0) {
    return { ok: false, reasonVi: VI_COPY.errors.audioEmpty };
  }

  if (!Number.isFinite(durationMs) || durationMs < AUDIO_LIMITS.MIN_DURATION_MS) {
    return { ok: false, reasonVi: VI_COPY.errors.audioTooShort };
  }

  if (durationMs > AUDIO_LIMITS.MAX_DURATION_MS) {
    return { ok: false, reasonVi: VI_COPY.errors.audioTooLong };
  }

  if (sizeBytes > AUDIO_LIMITS.MAX_BYTES) {
    return { ok: false, reasonVi: VI_COPY.errors.audioTooLarge };
  }

  return { ok: true };
}

export function isRecordingSupported(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }

  const hasGetUserMedia = typeof navigator.mediaDevices?.getUserMedia === 'function';
  const hasMediaRecorder =
    typeof MediaRecorder !== 'undefined' ||
    typeof (window as Window & { MediaRecorder?: unknown }).MediaRecorder !== 'undefined';

  return hasGetUserMedia && hasMediaRecorder;
}
