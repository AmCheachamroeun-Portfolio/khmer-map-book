import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useAudioGuideStore, type AudioTrackInput, type PrerecordedAudioAsset } from '@/stores/useAudioGuideStore';
import { formatAudioDuration } from '@/utils/format';

const track: AudioTrackInput = {
  articleId: 'regression',
  titleEn: 'Title',
  titleKm: 'ចំណងជើង',
  textEn: 'Narration',
  textKm: 'អត្ថបទ',
};

const voice = { voiceURI: 'km', name: 'Khmer', lang: 'km-KH' };
const speak = vi.fn();

class FakeAudio {
  static errorName = 'NotSupportedError';

  pause() {}
  play() {
    return Promise.reject(new DOMException('Test playback failure', FakeAudio.errorName));
  }
}

describe('audio playback', () => {
  beforeEach(() => {
    FakeAudio.errorName = 'NotSupportedError';
    speak.mockClear();
    vi.stubGlobal('Audio', FakeAudio);
    vi.stubGlobal('speechSynthesis', { cancel: vi.fn(), speak });
    vi.stubGlobal('SpeechSynthesisUtterance', class {
      constructor(public text: string) {}
    });
    useAudioGuideStore.setState({
      prerecordedAssets: [{ articleId: track.articleId, lang: 'km', src: '/audio/missing.mp3' } as PrerecordedAudioAsset],
      hasKhmerVoice: true,
      voices: [voice as SpeechSynthesisVoice],
      narrationPreference: 'km',
    });
  });

  afterEach(() => {
    useAudioGuideStore.getState().stop();
    vi.unstubAllGlobals();
  });

  it('falls back from unplayable MP3s to the preferred Khmer voice', async () => {
    useAudioGuideStore.getState().playTrack(track);
    await vi.waitFor(() => expect(speak).toHaveBeenCalledWith(expect.objectContaining({
      text: track.textKm,
      lang: 'km-KH',
      voice,
    })));
    expect(useAudioGuideStore.getState().playbackSource).toBe('speech-synthesis');
  });

  it('reports genuine autoplay rejection without switching playback engines', async () => {
    FakeAudio.errorName = 'NotAllowedError';
    useAudioGuideStore.getState().playTrack(track);
    await vi.waitFor(() => expect(useAudioGuideStore.getState().errorMessage).toMatch(/blocked by the browser/));
    expect(speak).not.toHaveBeenCalled();
  });

  it('keeps narration in the requested language when a Khmer voice is unavailable', async () => {
    useAudioGuideStore.setState({ hasKhmerVoice: false, voices: [] });
    useAudioGuideStore.getState().playTrack(track, 'km');
    await vi.waitFor(() => expect(useAudioGuideStore.getState().errorMessage).toMatch(/requires a Khmer voice/));
    expect(speak).not.toHaveBeenCalled();
  });
});

it('carries rounded seconds into the next minute', () => {
  expect(formatAudioDuration(419.7)).toBe('7:00');
  expect(formatAudioDuration(59.4)).toBe('0:59');
});
