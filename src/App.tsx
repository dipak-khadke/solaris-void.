import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { QuicksilverSoundEngine } from './audio/soundEngine';
import { LabDrawer } from './components/LabDrawer';
import { MinimalChrome } from './components/MinimalChrome';
import {
  CHAPTERS,
  type InteractionMode,
  type PaletteId,
  type WheelMode,
} from './data/chapters';
import {
  QuicksilverScene,
  type SceneParams,
  type TelemetryData,
} from './three/QuicksilverScene';

export default function App() {
  const [chapter, setChapter] = useState(0);
  const [labOpen, setLabOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [micReactive, setMicReactive] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  const [interactionMode, setInteractionMode] = useState<InteractionMode>('repel');
  const [wheelMode, setWheelMode] = useState<WheelMode>('chapters');
  const [palette, setPalette] = useState<PaletteId>('chrome');

  const [turbulence, setTurbulence] = useState(0.24);
  const [duneHeight, setDuneHeight] = useState(0.58);
  const [morphSpeed, setMorphSpeed] = useState(0.68);
  const [pointGlow, setPointGlow] = useState(0.56);
  const [spinSpeed, setSpinSpeed] = useState(0.32);
  const [musicVolume, setMusicVolume] = useState(65);

  const [telemetry, setTelemetry] = useState<TelemetryData>({
    fps: 60,
    morphPercent: 100,
  });

  // StrictMode-safe procedural + YouTube sound engine lifecycle
  const soundRef = useRef<QuicksilverSoundEngine | null>(null);
  const musicVolumeRef = useRef(musicVolume);
  musicVolumeRef.current = musicVolume;

  useEffect(() => {
    const engine = new QuicksilverSoundEngine();
    engine.setMusicVolume(musicVolumeRef.current);
    soundRef.current = engine;

    return () => {
      engine.dispose();
      if (soundRef.current === engine) {
        soundRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    soundRef.current?.setMusicVolume(musicVolume);
  }, [musicVolume]);

  const selectChapter = useCallback((nextIdx: number) => {
    const wrapped = ((nextIdx % CHAPTERS.length) + CHAPTERS.length) % CHAPTERS.length;
    setChapter((prev) => {
      if (prev !== wrapped) {
        soundRef.current?.playChapterChime(CHAPTERS[wrapped].noteFreq);
      }
      return wrapped;
    });
  }, []);

  const stepChapter = useCallback(
    (delta: 1 | -1) => {
      setChapter((prev) => {
        const next = ((prev + delta) % CHAPTERS.length + CHAPTERS.length) % CHAPTERS.length;
        soundRef.current?.playChapterChime(CHAPTERS[next].noteFreq);
        return next;
      });
    },
    []
  );

  const handleToggleSound = useCallback(async () => {
    const engine = soundRef.current;
    if (!engine) return;
    const next = !soundOn;
    const active = await engine.setEnabled(next);
    setSoundOn(active);
    if (active) {
      engine.playChapterChime(CHAPTERS[chapter].noteFreq);
    }
  }, [soundOn, chapter]);

  const handleToggleMic = useCallback(async () => {
    const engine = soundRef.current;
    if (!engine) return;
    const active = await engine.setMicReactive(!micReactive);
    setMicReactive(active);
  }, [micReactive]);

  const handleShockwave = useCallback((intensity: number) => {
    soundRef.current?.playShockwavePulse(intensity);
  }, []);

  const getAudioLevel = useCallback(() => {
    return soundRef.current?.getAudioLevel() ?? 0;
  }, []);

  const handleReplayLoop = useCallback(() => {
    setExploded(false);
    selectChapter(0);
    setResetSignal((n) => n + 1);
  }, [selectChapter]);

  const handleResetOrbit = useCallback(() => {
    setResetSignal((n) => n + 1);
  }, []);

  // Auto-play chapter progression loop
  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      stepChapter(1);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [autoPlay, stepChapter]);

  // Mobile vertical swipe navigation (only when wheelMode === 'chapters')
  useEffect(() => {
    let touchStartY = 0;
    let touchStartX = 0;
    let swiped = false;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchStartX = e.touches[0].clientX;
      swiped = false;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (swiped || wheelMode !== 'chapters' || e.changedTouches.length !== 1) return;
      const dy = touchStartY - e.changedTouches[0].clientY;
      const dx = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(dy) > 58 && Math.abs(dy) > Math.abs(dx) * 1.4) {
        swiped = true;
        stepChapter(dy > 0 ? 1 : -1);
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [wheelMode, stepChapter]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }

      const key = e.key;
      if (key >= '0' && key <= '5') {
        selectChapter(Number(key));
        return;
      }

      switch (key) {
        case 'ArrowDown':
        case 'ArrowRight':
          e.preventDefault();
          stepChapter(1);
          break;
        case 'ArrowUp':
        case 'ArrowLeft':
          e.preventDefault();
          stepChapter(-1);
          break;
        case ' ':
          e.preventDefault();
          setAutoPlay((v) => !v);
          break;
        case 'e':
        case 'E':
          setExploded((v) => !v);
          break;
        case 'r':
        case 'R':
          setResetSignal((n) => n + 1);
          break;
        case 'l':
        case 'L':
          setLabOpen((v) => !v);
          break;
        case 's':
        case 'S':
          void handleToggleSound();
          break;
        case 'Escape':
          setLabOpen(false);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectChapter, stepChapter, handleToggleSound]);

  const sceneParams: SceneParams = useMemo(
    () => ({
      chapter,
      interactionMode,
      wheelMode,
      palette,
      turbulence,
      duneHeight,
      morphSpeed,
      pointGlow,
      spinSpeed,
      exploded,
    }),
    [
      chapter,
      interactionMode,
      wheelMode,
      palette,
      turbulence,
      duneHeight,
      morphSpeed,
      pointGlow,
      spinSpeed,
      exploded,
    ]
  );

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#030305] text-[#f2f4f8]">
      {/* Dedicated WebGL 3D Canvas */}
      <QuicksilverScene
        params={sceneParams}
        resetSignal={resetSignal}
        getAudioLevel={getAudioLevel}
        onShockwave={handleShockwave}
        onTelemetry={setTelemetry}
        onWheelChapter={stepChapter}
      />

      {/* Atmospheric Vignette & Ultra-subtle Film Grain */}
      <div className="qs-vignette fixed inset-0 z-[2]" aria-hidden="true" />
      <div className="qs-grain fixed inset-0 z-[3]" aria-hidden="true" />

      {/* Ultra-minimal Editorial UI Chrome */}
      <MinimalChrome
        chapter={chapter}
        soundOn={soundOn}
        labOpen={labOpen}
        onSelectChapter={selectChapter}
        onToggleSound={() => void handleToggleSound()}
        onToggleLab={() => setLabOpen((v) => !v)}
        onReplayLoop={handleReplayLoop}
      />

      {/* Collapsible Glassmorphic Lab Drawer */}
      <LabDrawer
        open={labOpen}
        chapter={chapter}
        telemetry={telemetry}
        interactionMode={interactionMode}
        wheelMode={wheelMode}
        palette={palette}
        turbulence={turbulence}
        duneHeight={duneHeight}
        morphSpeed={morphSpeed}
        pointGlow={pointGlow}
        spinSpeed={spinSpeed}
        musicVolume={musicVolume}
        autoPlay={autoPlay}
        exploded={exploded}
        micReactive={micReactive}
        onClose={() => setLabOpen(false)}
        onSelectChapter={selectChapter}
        onChangeInteractionMode={setInteractionMode}
        onChangeWheelMode={setWheelMode}
        onChangePalette={setPalette}
        onChangeTurbulence={setTurbulence}
        onChangeDuneHeight={setDuneHeight}
        onChangeMorphSpeed={setMorphSpeed}
        onChangePointGlow={setPointGlow}
        onChangeSpinSpeed={setSpinSpeed}
        onChangeMusicVolume={setMusicVolume}
        onToggleAutoPlay={() => setAutoPlay((v) => !v)}
        onToggleExplode={() => setExploded((v) => !v)}
        onResetOrbit={handleResetOrbit}
        onToggleMic={() => void handleToggleMic()}
      />
    </main>
  );
}
