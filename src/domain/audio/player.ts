import { AUDIO_LIMITS } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';

export type PlaybackSpeed = 'normal' | 'slow';

export type PlaySampleResult =
  | { ok: true; source: 'audio_url' | 'web_speech' }
  | { ok: false; reasonVi: string };

let activeAudio: HTMLAudioElement | null = null;

function normalizeLang(lang: string): string {
  return lang.trim().replace(/_/g, '-').toLowerCase();
}

export function getPlaybackRate(speed: PlaybackSpeed): number {
  return speed === 'slow' ? AUDIO_LIMITS.SLOW_RATE : AUDIO_LIMITS.NORMAL_RATE;
}

export function pickBestEnglishVoice(
  voices: SpeechSynthesisVoice[],
): SpeechSynthesisVoice | null {
  for (const preferred of AUDIO_LIMITS.VOICE_PRIORITY) {
    const target = normalizeLang(preferred);
    const exactMatch = voices.find((voice) => normalizeLang(voice.lang) === target);
    if (exactMatch) {
      return exactMatch;
    }
  }

  return (
    voices.find((voice) => {
      const normalized = normalizeLang(voice.lang);
      return normalized === 'en' || normalized.startsWith('en-');
    }) ?? null
  );
}

export function stopSampleAudio(): void {
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // Ignore media cleanup errors
    }
    activeAudio = null;
  }

  if (
    typeof window !== 'undefined' &&
    window.speechSynthesis &&
    typeof window.speechSynthesis.cancel === 'function'
  ) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speech synthesis cancel errors
    }
  }
}

export async function playSampleAudio(
  text: string,
  speed: PlaybackSpeed = 'normal',
  audioUrl?: string,
): Promise<PlaySampleResult> {
  stopSampleAudio();

  const rate = getPlaybackRate(speed);
  const trimmedUrl = audioUrl?.trim();
  const AudioCtor =
    typeof Audio !== 'undefined'
      ? Audio
      : typeof window !== 'undefined'
        ? window.Audio
        : undefined;

  if (trimmedUrl && AudioCtor) {
    let audio: HTMLAudioElement | null = null;
    try {
      audio = new AudioCtor(trimmedUrl);
      audio.playbackRate = rate;
      activeAudio = audio;
      audio.onended = () => {
        if (activeAudio === audio) {
          activeAudio = null;
        }
      };
      await Promise.resolve(audio.play());
      return { ok: true, source: 'audio_url' };
    } catch {
      if (activeAudio === audio) {
        activeAudio = null;
      }
      // Fall back cleanly to Web Speech API
    }
  }

  const trimmedText = text.trim();
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
  const UtteranceCtor =
    typeof SpeechSynthesisUtterance !== 'undefined'
      ? SpeechSynthesisUtterance
      : typeof window !== 'undefined'
        ? window.SpeechSynthesisUtterance
        : undefined;

  if (!trimmedText || !synth || !UtteranceCtor || typeof synth.speak !== 'function') {
    return { ok: false, reasonVi: VI_COPY.errors.ttsMissing };
  }

  try {
    const voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
    const voice = pickBestEnglishVoice(voices);

    if (voices.length > 0 && !voice) {
      return { ok: false, reasonVi: VI_COPY.errors.ttsMissing };
    }

    const utterance = new UtteranceCtor(trimmedText);
    utterance.rate = rate;
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = AUDIO_LIMITS.VOICE_PRIORITY[0];
    }

    synth.speak(utterance);
    return { ok: true, source: 'web_speech' };
  } catch {
    return { ok: false, reasonVi: VI_COPY.errors.ttsMissing };
  }
}
