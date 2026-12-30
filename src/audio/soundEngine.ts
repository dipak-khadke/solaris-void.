/**
 * Minimal ambient typings for the YouTube IFrame Player API.
 */
interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead?: boolean): void;
  setVolume(volume: number): void;
  getVolume(): number;
  mute(): void;
  unMute(): void;
  destroy(): void;
}

interface YTPlayerEvent {
  target: YTPlayer;
  data: number;
}

interface YTPlayerOptions {
  height: string | number;
  width: string | number;
  videoId: string;
  playerVars?: Record<string, string | number>;
  events?: {
    onReady?: (event: YTPlayerEvent) => void;
    onStateChange?: (event: YTPlayerEvent) => void;
    onError?: (event: YTPlayerEvent) => void;
  };
}

interface YTNamespace {
  Player: new (element: HTMLElement | string, options: YTPlayerOptions) => YTPlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const YOUTUBE_VIDEO_ID = 'gCWaRhNUvfc';
const DEFAULT_MUSIC_VOLUME = 65;

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window is not available'));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') {
        prevReady();
      }
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        ytApiPromise = null;
        reject(new Error('YouTube IFrame API failed to initialize'));
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error('Failed to load YouTube IFrame API script'));
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

/**
 * Audio engine for Quicksilver.
 * - Background music: YouTube IFrame API (`gCWaRhNUvfc`, start 0, looped) in a hidden 1x1 container.
 * - Optional Mic Reactive FFT analyzer.
 */
export class QuicksilverSoundEngine {
  private ctx: AudioContext | null = null;
  private isEnabled = false;
  private disposed = false;

  // YouTube IFrame background music
  private ytContainer: HTMLDivElement | null = null;
  private ytHost: HTMLDivElement | null = null;
  private ytPlayer: YTPlayer | null = null;
  private ytReady = false;
  private ytInitStarted = false;
  private ytVolumeCurrent = 0;
  private targetMusicVolume = DEFAULT_MUSIC_VOLUME;
  private fadeFrameId: number | null = null;

  // Mic FFT analysis
  private micStream: MediaStream | null = null;
  private micAnalyser: AnalyserNode | null = null;
  private micSource: MediaStreamAudioSourceNode | null = null;
  private micData: Uint8Array<ArrayBuffer> | null = null;
  private micActive = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined' || this.disposed) return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  private ensureYouTubePlayer(): void {
    if (typeof document === 'undefined' || this.disposed || this.ytInitStarted) return;
    this.ytInitStarted = true;

    const container = document.createElement('div');
    container.setAttribute('aria-hidden', 'true');
    container.style.position = 'fixed';
    container.style.width = '1px';
    container.style.height = '1px';
    container.style.opacity = '0';
    container.style.pointerEvents = 'none';
    container.style.left = '-9999px';
    container.style.top = '-9999px';
    container.style.overflow = 'hidden';

    const host = document.createElement('div');
    container.appendChild(host);
    document.body.appendChild(container);

    this.ytContainer = container;
    this.ytHost = host;

    void loadYouTubeApi()
      .then((YT) => {
        if (this.disposed || !this.ytHost) return;

        this.ytPlayer = new YT.Player(this.ytHost, {
          width: 1,
          height: 1,
          videoId: YOUTUBE_VIDEO_ID,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            playlist: YOUTUBE_VIDEO_ID,
            start: 0,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (this.disposed) return;
              this.ytReady = true;
              event.target.setVolume(0);
              this.ytVolumeCurrent = 0;

              if (this.isEnabled) {
                event.target.unMute();
                event.target.seekTo(0, true);
                event.target.playVideo();
                this.fadeYouTubeVolume(this.targetMusicVolume, 650);
              }
            },
            onStateChange: (event) => {
              if (this.disposed) return;
              if (event.data === YT.PlayerState.ENDED && this.isEnabled) {
                event.target.seekTo(0, true);
                event.target.playVideo();
              }
            },
          },
        });
      })
      .catch(() => {
        // Keep SFX working even if YouTube API fails to load (e.g., offline / blocked)
        this.ytInitStarted = false;
      });
  }

  private cancelFade(): void {
    if (this.fadeFrameId !== null) {
      cancelAnimationFrame(this.fadeFrameId);
      this.fadeFrameId = null;
    }
  }

  private fadeYouTubeVolume(target: number, durationMs: number, onComplete?: () => void): void {
    this.cancelFade();
    const clampedTarget = Math.max(0, Math.min(100, target));

    if (!this.ytReady || !this.ytPlayer) {
      this.ytVolumeCurrent = clampedTarget;
      onComplete?.();
      return;
    }

    const startVol = this.ytVolumeCurrent;
    const startTime = performance.now();

    const step = (now: number) => {
      if (this.disposed || !this.ytPlayer) {
        this.fadeFrameId = null;
        return;
      }

      const t = Math.min(1, (now - startTime) / Math.max(1, durationMs));
      const eased = t * t * (3 - 2 * t);
      const vol = startVol + (clampedTarget - startVol) * eased;
      this.ytVolumeCurrent = vol;
      this.ytPlayer.setVolume(Math.round(vol));

      if (t < 1) {
        this.fadeFrameId = requestAnimationFrame(step);
      } else {
        this.fadeFrameId = null;
        onComplete?.();
      }
    };

    this.fadeFrameId = requestAnimationFrame(step);
  }

  public setMusicVolume(volume: number): void {
    const clamped = Math.max(0, Math.min(100, volume));
    this.targetMusicVolume = clamped;

    if (this.isEnabled && this.ytReady && this.ytPlayer) {
      this.cancelFade();
      this.ytVolumeCurrent = clamped;
      this.ytPlayer.setVolume(Math.round(clamped));
    }
  }

  public async setEnabled(enabled: boolean): Promise<boolean> {
    if (this.disposed) return false;
    this.isEnabled = enabled;

    if (!enabled) {
      // Fade YouTube music down to 0, then pause
      if (this.ytReady && this.ytPlayer) {
        this.fadeYouTubeVolume(0, 480, () => {
          if (!this.isEnabled && this.ytPlayer) {
            this.ytPlayer.pauseVideo();
          }
        });
      }
      return false;
    }

    // Initialize / start YouTube music and fade 0 -> targetMusicVolume
    this.ensureYouTubePlayer();
    if (this.ytReady && this.ytPlayer) {
      this.ytPlayer.unMute();
      this.ytPlayer.playVideo();
      this.fadeYouTubeVolume(this.targetMusicVolume, 650);
    }

    return true;
  }

  public playChapterChime(_freq: number): void {
    // Disabled so only the YouTube background music plays.
  }

  public playShockwavePulse(_intensity = 0.7): void {
    // Disabled so only the YouTube background music plays.
  }

  public async setMicReactive(enabled: boolean): Promise<boolean> {
    if (!enabled) {
      this.stopMic();
      return false;
    }

    const ctx = this.ensureContext();
    if (!ctx || !navigator.mediaDevices?.getUserMedia) return false;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (this.disposed) {
        stream.getTracks().forEach((t) => t.stop());
        return false;
      }
      this.micStream = stream;
      this.micSource = ctx.createMediaStreamSource(stream);
      this.micAnalyser = ctx.createAnalyser();
      this.micAnalyser.fftSize = 256;
      this.micAnalyser.smoothingTimeConstant = 0.82;
      this.micSource.connect(this.micAnalyser);
      this.micData = new Uint8Array(new ArrayBuffer(this.micAnalyser.frequencyBinCount));
      this.micActive = true;
      return true;
    } catch {
      this.stopMic();
      return false;
    }
  }

  public getAudioLevel(): number {
    if (!this.micActive || !this.micAnalyser || !this.micData) return 0;
    this.micAnalyser.getByteFrequencyData(this.micData);
    let sum = 0;
    const bins = Math.min(48, this.micData.length);
    for (let i = 0; i < bins; i++) {
      sum += this.micData[i];
    }
    return Math.min(1, sum / (bins * 165));
  }

  private stopMic(): void {
    this.micActive = false;
    if (this.micSource) {
      this.micSource.disconnect();
      this.micSource = null;
    }
    if (this.micStream) {
      this.micStream.getTracks().forEach((t) => t.stop());
      this.micStream = null;
    }
    this.micAnalyser = null;
    this.micData = null;
  }

  public dispose(): void {
    this.disposed = true;
    this.isEnabled = false;
    this.cancelFade();
    this.stopMic();

    if (this.ytPlayer) {
      try {
        this.ytPlayer.destroy();
      } catch {
        // ignore player teardown errors during unmount
      }
      this.ytPlayer = null;
    }
    this.ytReady = false;
    this.ytInitStarted = false;

    if (this.ytContainer && this.ytContainer.parentNode) {
      this.ytContainer.parentNode.removeChild(this.ytContainer);
    }
    this.ytContainer = null;
    this.ytHost = null;

    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
