import { RotateCcw, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';

interface MinimalChromeProps {
  chapter: number;
  soundOn: boolean;
  labOpen: boolean;
  onSelectChapter: (index: number) => void;
  onToggleSound: () => void;
  onToggleLab: () => void;
  onReplayLoop: () => void;
}

export function MinimalChrome({
  chapter,
  soundOn,
  labOpen,
  onSelectChapter,
  onToggleSound,
  onToggleLab,
  onReplayLoop,
}: MinimalChromeProps) {
  const current = CHAPTERS[chapter] ?? CHAPTERS[0];
  const isFinal = chapter === CHAPTERS.length - 1;

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between p-5 sm:p-8">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-4">
        {/* Top-left Brand Wordmark + Interlocking Infinity SVG */}
        <button
          type="button"
          onClick={() => onSelectChapter(0)}
          className="pointer-events-auto group flex items-center gap-3 text-left focus:outline-none"
          aria-label="Quicksilver home"
        >
          <svg
            width="28"
            height="14"
            viewBox="0 0 28 14"
            fill="none"
            className="text-white/90 transition-transform duration-500 group-hover:scale-105"
            aria-hidden="true"
          >
            <path
              d="M7 11.2C4.24 11.2 2 9.32 2 7C2 4.68 4.24 2.8 7 2.8C10.5 2.8 12.6 5.6 14 7C15.4 8.4 17.5 11.2 21 11.2C23.76 11.2 26 9.32 26 7C26 4.68 23.76 2.8 21 2.8C17.5 2.8 15.4 5.6 14 7"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M14 7C12.6 8.4 10.5 11.2 7 11.2"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeOpacity="0.45"
            />
          </svg>
          <span className="font-mono-tech text-[11px] font-medium tracking-[0.28em] text-white/90 group-hover:text-white transition-colors">
            QUICKSILVER
          </span>
        </button>

        {/* Top-right Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.22em] backdrop-blur-md transition-all duration-300 cursor-pointer ${
              soundOn
                ? 'border-white/40 bg-white/14 text-white shadow-[0_0_20px_rgba(255,255,255,0.12)]'
                : 'border-white/14 bg-black/30 text-white/70 hover:border-white/30 hover:text-white'
            }`}
            aria-pressed={soundOn}
            title="Toggle sound (S)"
          >
            {soundOn ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
            <span className="hidden sm:inline">SOUND</span>
          </button>

          <button
            type="button"
            onClick={onToggleLab}
            className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.22em] backdrop-blur-md transition-all duration-300 cursor-pointer ${
              labOpen
                ? 'border-white/45 bg-white/16 text-white shadow-[0_0_22px_rgba(255,255,255,0.15)]'
                : 'border-white/14 bg-black/30 text-white/75 hover:border-white/30 hover:text-white'
            }`}
            aria-expanded={labOpen}
            title="Toggle Lab Drawer (L)"
          >
            <SlidersHorizontal className="h-3 w-3" />
            <span>LAB</span>
          </button>
        </div>
      </header>

      {/* Right Edge Vertical Chapter Rail */}
      <nav
        aria-label="Chapters"
        className="pointer-events-auto fixed right-5 sm:right-8 top-1/2 -translate-y-1/2 z-10 hidden sm:flex flex-col items-end gap-3"
      >
        {CHAPTERS.map((item) => {
          const active = item.index === chapter;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => onSelectChapter(item.index)}
              className="group flex items-center gap-3 py-0.5 cursor-pointer focus:outline-none"
              aria-current={active ? 'step' : undefined}
              title={`${item.code} ${item.label}`}
            >
              <span
                className={`font-mono-tech text-[9px] tracking-[0.22em] transition-all duration-300 ${
                  active
                    ? 'text-white opacity-100 translate-x-0'
                    : 'text-white/40 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {item.label}
              </span>
              <span
                className={`font-mono-tech text-[9px] tracking-[0.14em] transition-colors duration-300 ${
                  active ? 'text-white' : 'text-white/35 group-hover:text-white/75'
                }`}
              >
                {item.code}
              </span>
              <span
                className={`block h-px transition-all duration-500 ease-out ${
                  active
                    ? 'w-8 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]'
                    : 'w-3 bg-white/25 group-hover:w-5 group-hover:bg-white/60'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Center / Lower-center Rack-Focus Editorial Typography */}
      <div className="pointer-events-none fixed inset-x-0 bottom-[13vh] sm:bottom-[14vh] flex flex-col items-center text-center px-6">
        <div key={current.code} className="max-w-2xl">
          <p className="animate-rack-focus-sub font-mono-tech text-[10px] sm:text-[10.5px] font-light tracking-[0.28em] text-white/58 uppercase mb-3">
            {current.sublabel}
          </p>
          <h1 className="animate-rack-focus font-serif-editorial text-[clamp(2.85rem,7.2vw,5.4rem)] leading-[0.94] tracking-[-0.015em] text-white/95 drop-shadow-[0_4px_28px_rgba(0,0,0,0.65)]">
            {current.headline}{' '}
            <span className="italic text-white/88">{current.headlineItalic}</span>
          </h1>
          <p className="animate-rack-focus-sub mx-auto mt-3.5 max-w-md font-mono-tech text-[10.5px] font-light leading-relaxed tracking-[0.06em] text-white/52">
            {current.caption}
          </p>

          {isFinal && (
            <div className="animate-rack-focus-sub pointer-events-auto mt-6 flex justify-center">
              <button
                type="button"
                onClick={onReplayLoop}
                className="group flex items-center gap-2.5 rounded-full border border-white/28 bg-black/35 px-5 py-2 font-mono-tech text-[10px] tracking-[0.26em] text-white/90 backdrop-blur-md transition-all duration-300 hover:border-white/65 hover:bg-white/12 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3 w-3 transition-transform duration-500 group-hover:-rotate-180" />
                <span>REPLAY THE LOOP</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Bar */}
      <footer className="flex items-end justify-between">
        {/* Bottom-left Chapter Counter */}
        <div className="flex items-baseline gap-2 font-mono-tech text-[11px] tracking-[0.2em]">
          <span className="text-white/95 font-medium">{current.code}</span>
          <span className="text-white/28">/</span>
          <span className="text-white/42">05</span>
          <span className="ml-2 hidden sm:inline text-[9px] tracking-[0.24em] text-white/38">
            {current.label}
          </span>
        </div>

        {/* Center subtle scroll cue on chapter 00 */}
        <div className="hidden md:flex flex-col items-center gap-2 text-white/42">
          <span className="font-mono-tech text-[9px] tracking-[0.24em]">
            {chapter === 0 ? 'SCROLL · DRAG · CLICK' : 'ARROWS · SPACE · E · R'}
          </span>
          {chapter === 0 && (
            <span className="animate-scroll-cue block h-5 w-px bg-gradient-to-b from-white/70 to-transparent" />
          )}
        </div>

        {/* Mobile compact chapter dots */}
        <div className="pointer-events-auto flex sm:hidden items-center gap-1.5">
          {CHAPTERS.map((item) => {
            const active = item.index === chapter;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => onSelectChapter(item.index)}
                className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                  active ? 'w-5 bg-white' : 'w-1.5 bg-white/30'
                }`}
                aria-label={`Chapter ${item.code} ${item.label}`}
              />
            );
          })}
        </div>

        {/* Bottom-right spacer on desktop for balance */}
        <div className="hidden sm:block text-right font-mono-tech text-[9px] tracking-[0.22em] text-white/32">
          32,700 NODES
        </div>
      </footer>
    </div>
  );
}
