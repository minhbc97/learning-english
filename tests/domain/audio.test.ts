import { afterEach, describe, expect, it, vi } from 'vitest';
import { AUDIO_LIMITS } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import {
  getPlaybackRate,
  pickBestEnglishVoice,
  playSampleAudio,
  stopSampleAudio,
} from '@/domain/audio/player';
import {
  isRecordingSupported,
  normalizeGeminiAudioMimeType,
  pickSupportedAudioMimeType,
  validateRecordingGuard,
} from '@/domain/audio/recorder';

function makeVoice(lang: string, name = lang): SpeechSynthesisVoice {
  return {
    lang,
    name,
    default: false,
    localService: true,
    voiceURI: name,
  };
}

class FakeUtterance {
  text: string;
  lang = '';
  rate = 1;
  voice: SpeechSynthesisVoice | null = null;

  constructor(text: string) {
    this.text = text;
  }
}

afterEach(() => {
  stopSampleAudio();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('browser hybrid audio player (src/domain/audio/player)', () => {
  describe('getPlaybackRate', () => {
    it('maps normal and slow speeds to AUDIO_LIMITS constants', () => {
      expect(getPlaybackRate('normal')).toBe(AUDIO_LIMITS.NORMAL_RATE);
      expect(getPlaybackRate('slow')).toBe(AUDIO_LIMITS.SLOW_RATE);
    });
  });

  describe('pickBestEnglishVoice', () => {
    it('prioritizes en-US over en-GB and other en-* voices', () => {
      const viVoice = makeVoice('vi-VN', 'Vietnamese');
      const auVoice = makeVoice('en-AU', 'Australian');
      const gbVoice = makeVoice('en-GB', 'British');
      const usVoice = makeVoice('en-US', 'American');

      expect(pickBestEnglishVoice([viVoice, auVoice, gbVoice, usVoice])).toBe(usVoice);
    });

    it('falls back to en-GB when en-US is unavailable', () => {
      const auVoice = makeVoice('en-AU');
      const gbVoice = makeVoice('en-GB');

      expect(pickBestEnglishVoice([auVoice, gbVoice])).toBe(gbVoice);
    });

    it('falls back to any en-* or en voice when en-US and en-GB are unavailable', () => {
      const viVoice = makeVoice('vi-VN');
      const auVoice = makeVoice('en-AU');

      expect(pickBestEnglishVoice([viVoice, auVoice])).toBe(auVoice);
      expect(pickBestEnglishVoice([viVoice, makeVoice('en')])?.lang).toBe('en');
    });

    it('normalizes case and underscore locale separators', () => {
      const usLowerUnderscore = makeVoice('en_us', 'Android US');
      const gbMixed = makeVoice('EN-gb', 'Mixed GB');

      expect(pickBestEnglishVoice([gbMixed, usLowerUnderscore])).toBe(usLowerUnderscore);
      expect(pickBestEnglishVoice([gbMixed])).toBe(gbMixed);
    });

    it('returns null when no English voices exist', () => {
      expect(pickBestEnglishVoice([])).toBeNull();
      expect(pickBestEnglishVoice([makeVoice('vi-VN'), makeVoice('ja-JP')])).toBeNull();
    });
  });

  describe('playSampleAudio & stopSampleAudio', () => {
    it('returns ttsMissing safely in SSR without throwing', async () => {
      expect(() => stopSampleAudio()).not.toThrow();

      const result = await playSampleAudio('Good morning');
      expect(result).toEqual({ ok: false, reasonVi: VI_COPY.errors.ttsMissing });
    });

    it('prefers <audio> playback with playbackRate when audioUrl is provided and stops cleanly', async () => {
      const playMock = vi.fn().mockResolvedValue(undefined);
      const pauseMock = vi.fn();
      const createdInstances: FakeAudio[] = [];

      class FakeAudio {
        src: string;
        playbackRate = 1;
        currentTime = 4.2;
        play = playMock;
        pause = pauseMock;

        constructor(src: string) {
          this.src = src;
          createdInstances.push(this);
        }
      }

      vi.stubGlobal('Audio', FakeAudio);

      const result = await playSampleAudio(
        'Please confirm your appointment.',
        'slow',
        'https://cdn.example.com/audio/appointment.mp3',
      );

      expect(result).toEqual({ ok: true, source: 'audio_url' });
      expect(createdInstances).toHaveLength(1);
      const created = createdInstances[0];
      expect(created.src).toBe('https://cdn.example.com/audio/appointment.mp3');
      expect(created.playbackRate).toBe(AUDIO_LIMITS.SLOW_RATE);
      expect(playMock).toHaveBeenCalledTimes(1);

      stopSampleAudio();
      expect(pauseMock).toHaveBeenCalledTimes(1);
      expect(created.currentTime).toBe(0);
    });

    it('falls back to window.speechSynthesis when audioUrl playback fails', async () => {
      class FailingAudio {
        playbackRate = 1;
        currentTime = 0;
        play = vi.fn().mockRejectedValue(new Error('Network error'));
        pause = vi.fn();
      }

      const usVoice = makeVoice('en-US', 'Samantha');
      const speakMock = vi.fn();
      const cancelMock = vi.fn();

      vi.stubGlobal('Audio', FailingAudio);
      vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
      vi.stubGlobal('window', {
        speechSynthesis: {
          getVoices: () => [makeVoice('vi-VN'), usVoice],
          speak: speakMock,
          cancel: cancelMock,
        },
      });

      const result = await playSampleAudio(
        'I have an appointment today.',
        'normal',
        'https://cdn.example.com/broken.mp3',
      );

      expect(result).toEqual({ ok: true, source: 'web_speech' });
      expect(cancelMock).toHaveBeenCalled();
      expect(speakMock).toHaveBeenCalledTimes(1);
      const spoken = speakMock.mock.calls[0][0] as FakeUtterance;
      expect(spoken.text).toBe('I have an appointment today.');
      expect(spoken.voice).toBe(usVoice);
      expect(spoken.lang).toBe('en-US');
      expect(spoken.rate).toBe(AUDIO_LIMITS.NORMAL_RATE);
    });

    it('uses Web Speech API with selected English voice and slow rate when audioUrl is omitted', async () => {
      const gbVoice = makeVoice('en-GB', 'Daniel');
      const speakMock = vi.fn();
      const cancelMock = vi.fn();

      vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
      vi.stubGlobal('window', {
        speechSynthesis: {
          getVoices: () => [makeVoice('vi-VN'), gbVoice],
          speak: speakMock,
          cancel: cancelMock,
        },
      });

      const result = await playSampleAudio('Schedule a meeting', 'slow');

      expect(result).toEqual({ ok: true, source: 'web_speech' });
      const spoken = speakMock.mock.calls[0][0] as FakeUtterance;
      expect(spoken.voice).toBe(gbVoice);
      expect(spoken.rate).toBe(AUDIO_LIMITS.SLOW_RATE);
    });

    it('returns ttsMissing when browser voices exist but none is English', async () => {
      const speakMock = vi.fn();

      vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
      vi.stubGlobal('window', {
        speechSynthesis: {
          getVoices: () => [makeVoice('vi-VN'), makeVoice('fr-FR')],
          speak: speakMock,
          cancel: vi.fn(),
        },
      });

      const result = await playSampleAudio('Hello there');
      expect(result).toEqual({ ok: false, reasonVi: VI_COPY.errors.ttsMissing });
      expect(speakMock).not.toHaveBeenCalled();
    });

    it('falls back to default en-US lang tag when getVoices() is initially empty', async () => {
      const speakMock = vi.fn();

      vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
      vi.stubGlobal('window', {
        speechSynthesis: {
          getVoices: () => [],
          speak: speakMock,
          cancel: vi.fn(),
        },
      });

      const result = await playSampleAudio('Welcome aboard');
      expect(result).toEqual({ ok: true, source: 'web_speech' });
      const spoken = speakMock.mock.calls[0][0] as FakeUtterance;
      expect(spoken.voice).toBeNull();
      expect(spoken.lang).toBe(AUDIO_LIMITS.VOICE_PRIORITY[0]);
      expect(spoken.rate).toBe(AUDIO_LIMITS.NORMAL_RATE);
    });
  });
});

describe('browser audio recorder guards (src/domain/audio/recorder)', () => {
  describe('pickSupportedAudioMimeType', () => {
    it('follows AUDIO_LIMITS.RECORDER_MIME_PRIORITY for Chrome and iOS Safari', () => {
      // Chrome / Android supports opus webm
      expect(pickSupportedAudioMimeType(() => true)).toBe('audio/webm;codecs=opus');

      // Fallback to generic webm when opus codec string is unsupported
      expect(pickSupportedAudioMimeType((mime) => mime === 'audio/webm' || mime === 'audio/mp4')).toBe(
        'audio/webm',
      );

      // iOS Safari supports only audio/mp4
      expect(pickSupportedAudioMimeType((mime) => mime === 'audio/mp4')).toBe('audio/mp4');

      // No supported MIME
      expect(pickSupportedAudioMimeType(() => false)).toBeNull();
    });
  });

  describe('validateRecordingGuard', () => {
    it('rejects empty recordings (sizeBytes <= 0)', () => {
      expect(validateRecordingGuard(2_000, 0)).toEqual({
        ok: false,
        reasonVi: VI_COPY.errors.audioEmpty,
      });
      expect(validateRecordingGuard(0, 0)).toEqual({
        ok: false,
        reasonVi: VI_COPY.errors.audioEmpty,
      });
      expect(validateRecordingGuard(2_000, -10)).toEqual({
        ok: false,
        reasonVi: VI_COPY.errors.audioEmpty,
      });
    });

    it('rejects recordings shorter than MIN_DURATION_MS', () => {
      expect(validateRecordingGuard(AUDIO_LIMITS.MIN_DURATION_MS - 1, 1_024)).toEqual({
        ok: false,
        reasonVi: VI_COPY.errors.audioTooShort,
      });
    });

    it('rejects recordings longer than MAX_DURATION_MS', () => {
      expect(validateRecordingGuard(AUDIO_LIMITS.MAX_DURATION_MS + 1, 10_000)).toEqual({
        ok: false,
        reasonVi: VI_COPY.errors.audioTooLong,
      });
    });

    it('rejects recordings exceeding MAX_BYTES', () => {
      expect(validateRecordingGuard(3_000, AUDIO_LIMITS.MAX_BYTES + 1)).toEqual({
        ok: false,
        reasonVi: VI_COPY.errors.audioTooLarge,
      });
    });

    it('accepts valid recordings including exact boundary values', () => {
      expect(validateRecordingGuard(AUDIO_LIMITS.MIN_DURATION_MS, 1)).toEqual({ ok: true });
      expect(validateRecordingGuard(AUDIO_LIMITS.MAX_DURATION_MS, AUDIO_LIMITS.MAX_BYTES)).toEqual({
        ok: true,
      });
      expect(validateRecordingGuard(4_500, 64_000)).toEqual({ ok: true });
    });
  });

  describe('normalizeGeminiAudioMimeType', () => {
    it('strips codec parameters and maps audio/mp4 to audio/m4a for Gemini compatibility', () => {
      expect(normalizeGeminiAudioMimeType('audio/webm;codecs=opus')).toBe('audio/webm');
      expect(normalizeGeminiAudioMimeType('audio/webm')).toBe('audio/webm');
      expect(normalizeGeminiAudioMimeType('audio/mp4')).toBe('audio/m4a');
      expect(normalizeGeminiAudioMimeType('audio/mp4; codecs=mp4a.40.2')).toBe('audio/m4a');
      expect(normalizeGeminiAudioMimeType('AUDIO/OGG;codecs=opus')).toBe('audio/ogg');
      expect(normalizeGeminiAudioMimeType('audio/wav')).toBe('audio/wav');
      expect(normalizeGeminiAudioMimeType('text/plain')).toBeNull();
      expect(normalizeGeminiAudioMimeType('audio/x-unknown-codec')).toBeNull();
    });
  });

  describe('isRecordingSupported', () => {
    it('returns false in SSR without window', () => {
      expect(isRecordingSupported()).toBe(false);
    });

    it('returns false when MediaRecorder or getUserMedia is missing', () => {
      vi.stubGlobal('window', {});
      vi.stubGlobal('navigator', { mediaDevices: {} });
      expect(isRecordingSupported()).toBe(false);

      vi.stubGlobal('navigator', { mediaDevices: { getUserMedia: vi.fn() } });
      expect(isRecordingSupported()).toBe(false);
    });

    it('returns true when getUserMedia and MediaRecorder are both available', () => {
      vi.stubGlobal('window', {});
      vi.stubGlobal('navigator', { mediaDevices: { getUserMedia: vi.fn() } });
      vi.stubGlobal('MediaRecorder', class FakeMediaRecorder {});

      expect(isRecordingSupported()).toBe(true);
    });
  });
});
