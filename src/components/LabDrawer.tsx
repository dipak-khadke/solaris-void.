import { Mic, MicOff, Pause, Play, RotateCcw, Sparkles, X } from 'lucide-react';
import {
  CHAPTERS,
  PALETTE_PRESETS,
  TOTAL_PARTICLES,
  type InteractionMode,
  type PaletteId,
  type WheelMode,
} from '../data/chapters';
import type { TelemetryData } from '../three/QuicksilverScene';

interface LabDrawerProps {
  open: boolean;
  chapter: number;
  telemetry: TelemetryData;
  interactionMode: InteractionMode;
  wheelMode: WheelMode;
  palette: PaletteId;
  turbulence: number;
  duneHeight: number;
  morphSpeed: number;
  pointGlow: number;
  spinSpeed: number;
  musicVolume: number;
  autoPlay: boolean;
  exploded: boolean;
  micReactive: boolean;
  onClose: () => void;
  onSelectChapter: (index: number) => void;
  onChangeInteractionMode: (mode: InteractionMode) => void;
  onChangeWheelMode: (mode: WheelMode) => void;
  onChangePalette: (palette: PaletteId) => void;
  onChangeTurbulence: (value: number) => void;
  onChangeDuneHeight: (value: number) => void;
  onChangeMorphSpeed: (value: number) => void;
  onChangePointGlow: (value: number) => void;
  onChangeSpinSpeed: (value: number) => void;
  onChangeMusicVolume: (value: number) => void;
  onToggleAutoPlay: () => void;
  onToggleExplode: () => void;
  onResetOrbit: () => void;
  onToggleMic: () => void;
}

const INTERACTION_MODES: { id: InteractionMode; label: string }[] = [
  { id: 'repel', label: 'Repel' },
  { id: 'attract', label: 'Attract' },
  { id: 'vortex', label: 'Vortex' },
  { id: 'ripple', label: 'Ripple' },
];

export function LabDrawer({
  open,
  chapter,
  telemetry,
  interactionMode,
  wheelMode,
  palette,
  turbulence,
  duneHeight,
  morphSpeed,
  pointGlow,
  spinSpeed,
  musicVolume,
  autoPlay,
  exploded,
  micReactive,
  onClose,
  onSelectChapter,
  onChangeInteractionMode,
  onChangeWheelMode,
  onChangePalette,
  onChangeTurbulence,
  onChangeDuneHeight,
  onChangeMorphSpeed,
  onChangePointGlow,
  onChangeSpinSpeed,
  onChangeMusicVolume,
  onToggleAutoPlay,
  onToggleExplode,
  onResetOrbit,
  onToggleMic,
}: LabDrawerProps) {
  return (
    <aside
      aria-label="Lab Controls"
      aria-hidden={!open}
      className={`fixed top-0 right-0 z-30 h-full w-[min(320px,92vw)] border-l border-white/12 bg-[#06060a]/78 backdrop-blur-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        open ? 'translate-x-0' : 'translate-x-full pointer-events-none'
      }`}
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white/85 shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
            <span className="font-mono-tech text-[10px] font-medium tracking-[0.26em] text-white/90">
              QUICKSILVER LAB
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-white/55 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            aria-label="Close Lab drawer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="qs-scroll flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Live Telemetry */}
          <section>
            <div className="mb-2.5 font-mono-tech text-[9px] tracking-[0.24em] text-white/42">
              TELEMETRY
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2">
                <div className="font-mono-tech text-[8px] tracking-[0.2em] text-white/40">
                  FPS
                </div>
                <div className="mt-0.5 font-mono-tech text-[13px] font-medium text-white/92 tabular-nums">
                  {telemetry.fps}
                </div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2">
                <div className="font-mono-tech text-[8px] tracking-[0.2em] text-white/40">
                  NODES
                </div>
                <div className="mt-0.5 font-mono-tech text-[13px] font-medium text-white/92 tabular-nums">
                  {TOTAL_PARTICLES.toLocaleString()}
                </div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2">
                <div className="font-mono-tech text-[8px] tracking-[0.2em] text-white/40">
                  MORPH
                </div>
                <div className="mt-0.5 font-mono-tech text-[13px] font-medium text-white/92 tabular-nums">
                  {telemetry.morphPercent}%
                </div>
              </div>
            </div>
          </section>

          {/* Interaction Mode Switcher */}
          <section>
            <div className="mb-2.5 font-mono-tech text-[9px] tracking-[0.24em] text-white/42">
              POINTER FIELD
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {INTERACTION_MODES.map((m) => {
                const active = interactionMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onChangeInteractionMode(m.id)}
                    className={`rounded-md border px-2.5 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] transition-all cursor-pointer ${
                      active
                        ? 'border-white/45 bg-white/16 text-white'
                        : 'border-white/10 bg-white/[0.02] text-white/55 hover:border-white/25 hover:text-white/90'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Chapter Scrubber */}
          <section>
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono-tech text-[9px] tracking-[0.24em] text-white/42">
                CHAPTER
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-white/85">
                {CHAPTERS[chapter].code} · {CHAPTERS[chapter].label}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={5}
              step={1}
              value={chapter}
              onChange={(e) => onSelectChapter(Number(e.target.value))}
              className="qs-slider"
              aria-label="Chapter scrubber"
            />
            <div className="mt-1 flex justify-between font-mono-tech text-[8px] text-white/35">
              {CHAPTERS.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => onSelectChapter(c.index)}
                  className={`cursor-pointer transition-colors ${
                    chapter === c.index ? 'text-white' : 'hover:text-white/75'
                  }`}
                >
                  {c.code}
                </button>
              ))}
            </div>
          </section>

          {/* Sliders */}
          <section className="space-y-3.5">
            <div className="font-mono-tech text-[9px] tracking-[0.24em] text-white/42">
              PARAMETERS
            </div>

            <SliderRow
              label="Turbulence"
              value={turbulence}
              min={0}
              max={1}
              step={0.01}
              display={`${Math.round(turbulence * 100)}%`}
              onChange={onChangeTurbulence}
            />
            <SliderRow
              label="Dune Height"
              value={duneHeight}
              min={0}
              max={1.4}
              step={0.01}
              display={duneHeight.toFixed(2)}
              onChange={onChangeDuneHeight}
            />
            <SliderRow
              label="Morph Speed"
              value={morphSpeed}
              min={0.1}
              max={1.6}
              step={0.02}
              display={`${morphSpeed.toFixed(2)}x`}
              onChange={onChangeMorphSpeed}
            />
            <SliderRow
              label="Point Glow"
              value={pointGlow}
              min={0.1}
              max={1.2}
              step={0.01}
              display={pointGlow.toFixed(2)}
              onChange={onChangePointGlow}
            />
            <SliderRow
              label="Spin Speed"
              value={spinSpeed}
              min={0}
              max={1.5}
              step={0.01}
              display={`${spinSpeed.toFixed(2)}x`}
              onChange={onChangeSpinSpeed}
            />
            <SliderRow
              label="Music Volume"
              value={musicVolume}
              min={0}
              max={100}
              step={1}
              display={`${Math.round(musicVolume)}%`}
              onChange={onChangeMusicVolume}
            />
          </section>

          {/* Quick Toggles */}
          <section className="space-y-2">
            <div className="mb-2.5 font-mono-tech text-[9px] tracking-[0.24em] text-white/42">
              ACTIONS
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={onToggleAutoPlay}
                className={`flex items-center justify-center gap-1.5 rounded-md border px-2.5 py-2 font-mono-tech text-[9.5px] tracking-[0.16em] transition-all cursor-pointer ${
                  autoPlay
                    ? 'border-white/45 bg-white/16 text-white'
                    : 'border-white/12 bg-white/[0.02] text-white/65 hover:border-white/30 hover:text-white'
                }`}
              >
                {autoPlay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>AUTO-PLAY</span>
              </button>

              <button
                type="button"
                onClick={onToggleExplode}
                className={`flex items-center justify-center gap-1.5 rounded-md border px-2.5 py-2 font-mono-tech text-[9.5px] tracking-[0.16em] transition-all cursor-pointer ${
                  exploded
                    ? 'border-white/45 bg-white/16 text-white'
                    : 'border-white/12 bg-white/[0.02] text-white/65 hover:border-white/30 hover:text-white'
                }`}
              >
                <Sparkles className="h-3 w-3" />
                <span>{exploded ? 'REFORM' : 'EXPLODE'}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={onToggleMic}
                className={`flex items-center justify-center gap-1.5 rounded-md border px-2.5 py-2 font-mono-tech text-[9.5px] tracking-[0.16em] transition-all cursor-pointer ${
                  micReactive
                    ? 'border-white/45 bg-white/16 text-white'
                    : 'border-white/12 bg-white/[0.02] text-white/65 hover:border-white/30 hover:text-white'
                }`}
              >
                {micReactive ? <Mic className="h-3 w-3" /> : <MicOff className="h-3 w-3" />}
                <span>MIC</span>
              </button>

              <button
                type="button"
                onClick={onResetOrbit}
                className="flex items-center justify-center gap-1.5 rounded-md border border-white/12 bg-white/[0.02] px-2.5 py-2 font-mono-tech text-[9.5px] tracking-[0.16em] text-white/65 transition-all hover:border-white/30 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>RESET</span>
              </button>
            </div>
          </section>

          {/* Scroll Wheel Mode */}
          <section>
            <div className="mb-2.5 font-mono-tech text-[9px] tracking-[0.24em] text-white/42">
              SCROLL WHEEL
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(['chapters', 'zoom'] as WheelMode[]).map((mode) => {
                const active = wheelMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onChangeWheelMode(mode)}
                    className={`rounded-md border px-2.5 py-1.5 font-mono-tech text-[9.5px] uppercase tracking-[0.18em] transition-all cursor-pointer ${
                      active
                        ? 'border-white/45 bg-white/16 text-white'
                        : 'border-white/10 bg-white/[0.02] text-white/55 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Palette Switcher */}
          <section>
            <div className="mb-2.5 font-mono-tech text-[9px] tracking-[0.24em] text-white/42">
              PALETTE
            </div>
            <div className="space-y-1.5">
              {PALETTE_PRESETS.map((preset) => {
                const active = palette === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onChangePalette(preset.id)}
                    className={`flex w-full items-center gap-3 rounded-md border px-3 py-2 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-white/45 bg-white/12 text-white'
                        : 'border-white/10 bg-white/[0.02] text-white/60 hover:border-white/25 hover:text-white/90'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/25"
                      style={{ background: preset.swatch }}
                    />
                    <span className="font-mono-tech text-[10px] tracking-[0.12em]">
                      {preset.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Footer Shortcuts Legend */}
        <div className="border-t border-white/10 px-5 py-3 font-mono-tech text-[8.5px] tracking-[0.16em] text-white/38">
          0–5 JUMP · ARROWS STEP · SPACE PLAY · E EXPLODE · R RESET · S SOUND · L LAB
        </div>
      </div>
    </aside>
  );
}

interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}

function SliderRow({ label, value, min, max, step, display, onChange }: SliderRowProps) {
  return (
    <div>
      <div className="flex items-center justify-between font-mono-tech text-[9.5px] tracking-[0.14em]">
        <span className="text-white/62">{label}</span>
        <span className="text-white/88 tabular-nums">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="qs-slider"
        aria-label={label}
      />
    </div>
  );
}
