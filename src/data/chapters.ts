export type InteractionMode = 'repel' | 'attract' | 'vortex' | 'ripple';
export type WheelMode = 'chapters' | 'zoom';
export type PaletteId = 'chrome' | 'platinum' | 'sapphire' | 'mercury';

export interface PalettePreset {
  id: PaletteId;
  name: string;
  coreHex: string;
  midHex: string;
  edgeHex: string;
  duneHex: string;
  swatch: string;
}

export interface CameraPose {
  yaw: number;
  pitch: number;
  distance: number;
  targetY: number;
}

export interface ChapterDefinition {
  index: number;
  code: string;
  label: string;
  headline: string;
  headlineItalic: string;
  sublabel: string;
  caption: string;
  camera: CameraPose;
  noteFreq: number;
}

export const PALETTE_PRESETS: PalettePreset[] = [
  {
    id: 'chrome',
    name: 'Quicksilver Chrome',
    coreHex: '#ffffff',
    midHex: '#c6cdd8',
    edgeHex: '#636d7c',
    duneHex: '#8d96a5',
    swatch: 'linear-gradient(135deg, #ffffff 0%, #aeb7c4 52%, #4e5664 100%)',
  },
  {
    id: 'platinum',
    name: 'Liquid Platinum',
    coreHex: '#faf9f5',
    midHex: '#d5d2ca',
    edgeHex: '#7d7a72',
    duneHex: '#9a968e',
    swatch: 'linear-gradient(135deg, #faf9f5 0%, #c8c4b9 52%, #66635c 100%)',
  },
  {
    id: 'sapphire',
    name: 'Cold Sapphire',
    coreHex: '#f4f8ff',
    midHex: '#b8cbe6',
    edgeHex: '#5b7191',
    duneHex: '#7d92b0',
    swatch: 'linear-gradient(135deg, #f4f8ff 0%, #9ab4d6 52%, #475a78 100%)',
  },
  {
    id: 'mercury',
    name: 'Warm Mercury',
    coreHex: '#fff9f2',
    midHex: '#d8ccc0',
    edgeHex: '#827366',
    duneHex: '#9d8f82',
    swatch: 'linear-gradient(135deg, #fff9f2 0%, #cabcae 52%, #66594e 100%)',
  },
];

export const CHAPTERS: ChapterDefinition[] = [
  {
    index: 0,
    code: '00',
    label: 'BEGIN',
    headline: 'Before form,',
    headlineItalic: 'tension.',
    sublabel: '00 / AWAKENING — LIQUID SILVER KNOT',
    caption: '18,000 suspended nodes suspended in a quiet gravitational well.',
    camera: { yaw: 0.25, pitch: 0.16, distance: 10.4, targetY: 0.1 },
    noteFreq: 220.0, // A3
  },
  {
    index: 1,
    code: '01',
    label: 'SPIRAL',
    headline: 'Centrifugal',
    headlineItalic: 'memory.',
    sublabel: '01 / SPIRAL — LOGARITHMIC ARMS',
    caption: 'Angular momentum fans the core into five sweeping Fibonacci streams.',
    camera: { yaw: 0.65, pitch: 0.56, distance: 11.4, targetY: 0.0 },
    noteFreq: 261.63, // C4
  },
  {
    index: 2,
    code: '02',
    label: 'HELIX',
    headline: 'Two currents,',
    headlineItalic: 'one axis.',
    sublabel: '02 / HELIX — INTERTWINED LATTICE',
    caption: 'Paired silver filaments braid upward, bound by resonant harmonic rungs.',
    camera: { yaw: -0.55, pitch: 0.08, distance: 10.8, targetY: 0.15 },
    noteFreq: 293.66, // D4
  },
  {
    index: 3,
    code: '03',
    label: 'DRIFT',
    headline: 'Weightless',
    headlineItalic: 'currents.',
    sublabel: '03 / DRIFT — NEBULA RIBBON',
    caption: 'Matter shears along a laminar wind curve, fading into specular dust.',
    camera: { yaw: -0.18, pitch: 0.24, distance: 11.8, targetY: 0.1 },
    noteFreq: 329.63, // E4
  },
  {
    index: 4,
    code: '04',
    label: 'SAND',
    headline: 'Measured in',
    headlineItalic: 'quiet waves.',
    sublabel: '04 / SAND — STRATIFIED DUNES',
    caption: 'Time settles into layered ridges suspended above a breathing horizon.',
    camera: { yaw: 0.38, pitch: 0.32, distance: 11.2, targetY: -0.1 },
    noteFreq: 392.0, // G4
  },
  {
    index: 5,
    code: '05',
    label: 'LOOP',
    headline: 'Endings fold',
    headlineItalic: 'into start.',
    sublabel: '05 / LOOP — CONTINUOUS MÖBIUS',
    caption: 'A single edge twisted through space, returning seamlessly to zero.',
    camera: { yaw: 0.0, pitch: 0.22, distance: 10.2, targetY: 0.1 },
    noteFreq: 440.0, // A4
  },
];

export const SCULPTURE_COUNT = 18000;
export const DUNE_COLS = 140;
export const DUNE_ROWS = 80;
export const DUNE_COUNT = DUNE_COLS * DUNE_ROWS; // 11,200
export const STAR_COUNT = 3500;
export const TOTAL_PARTICLES = SCULPTURE_COUNT + DUNE_COUNT + STAR_COUNT; // 32,700
