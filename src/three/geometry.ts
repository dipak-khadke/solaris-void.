import { DUNE_COLS, DUNE_ROWS, SCULPTURE_COUNT, STAR_COUNT } from '../data/chapters';

/** Fast deterministic PRNG (Mulberry32) so shapes remain repeatable across reloads. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface SculptureDatasets {
  /** 6 Float32Arrays of length SCULPTURE_COUNT * 3 */
  positions: Float32Array[];
  /** Per-particle random vector (x, y, z in [0,1]) for turbulence, burst, flicker */
  seeds: Float32Array;
  /** Per-particle base size multiplier */
  sizes: Float32Array;
  /** Per-particle brightness / shade factor (0.25..1.0) */
  shades: Float32Array;
}

/**
 * 00 BEGIN — Sculpted liquid-silver sphere / organic torus knot awakening.
 * Combines a crisp (3, 5) torus knot ribbon with an inner mercury sphere veil.
 */
function generateBegin(count: number, rand: () => number): Float32Array {
  const out = new Float32Array(count * 3);
  const knotCount = Math.floor(count * 0.68);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    if (i < knotCount) {
      const t = (i / knotCount) * Math.PI * 2 + (rand() - 0.5) * 0.012;
      const p = 3;
      const q = 5;
      const rKnot = 1.68 + 0.64 * Math.cos(q * t);
      const cx = rKnot * Math.cos(p * t);
      const cy = rKnot * Math.sin(p * t) * 0.88;
      const cz = 0.86 * Math.sin(q * t);

      // Build tube offset around knot point
      const angle = rand() * Math.PI * 2;
      const radial = (0.12 + 0.34 * Math.pow(rand(), 0.72));
      const nx = Math.cos(p * t);
      const ny = Math.sin(p * t);
      const tx = -Math.sin(p * t);
      const ty = Math.cos(p * t);

      const ox = (nx * Math.cos(angle) + tx * 0.25 * Math.sin(angle)) * radial;
      const oy = (ny * Math.cos(angle) + ty * 0.25 * Math.sin(angle)) * radial;
      const oz = Math.sin(angle) * radial * 1.15;

      out[i3] = cx + ox;
      out[i3 + 1] = cy + oy + 0.28;
      out[i3 + 2] = cz + oz;
    } else {
      // Inner suspended liquid-silver sphere shell (Fibonacci lattice + subtle harmonic bump)
      const j = i - knotCount;
      const n = count - knotCount;
      const phi = Math.acos(1 - (2 * (j + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * j;

      const ripple =
        0.09 * Math.sin(phi * 6.0) * Math.cos(theta * 4.0) +
        0.06 * Math.cos(phi * 9.0 + theta * 3.0);
      const radius = 1.18 + ripple + (rand() - 0.5) * 0.08;

      out[i3] = radius * Math.sin(phi) * Math.cos(theta);
      out[i3 + 1] = radius * Math.cos(phi) + 0.28;
      out[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
  }

  return out;
}

/**
 * 01 SPIRAL — Logarithmic 3D galaxy / Fibonacci spiral arms.
 */
function generateSpiral(count: number, rand: () => number): Float32Array {
  const out = new Float32Array(count * 3);
  const arms = 5;
  const maxRadius = 5.4;

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const u = rand();

    if (u < 0.16) {
      // Luminous galactic core bulge
      const phi = Math.acos(1 - 2 * rand());
      const theta = rand() * Math.PI * 2;
      const r = Math.pow(rand(), 1.8) * 1.35;
      out[i3] = r * Math.sin(phi) * Math.cos(theta);
      out[i3 + 1] = r * Math.cos(phi) * 0.45 + 0.2;
      out[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    } else if (u < 0.9) {
      // Logarithmic spiral arms
      const arm = i % arms;
      const t = Math.pow(rand(), 0.78);
      const radius = 0.28 + t * maxRadius;
      const spinAngle = radius * 1.35;
      const armAngle = (arm / arms) * Math.PI * 2;

      const spread = (0.14 + t * 0.52) * (rand() - 0.5) * 2.0;
      const heightSpread = (0.28 * (1 - t * 0.55) + 0.08) * (rand() - 0.5) * 2.0;

      const angle = armAngle + spinAngle + spread * 0.22;
      const x = Math.cos(angle) * radius + (rand() - 0.5) * spread * 0.55;
      const z = Math.sin(angle) * radius + (rand() - 0.5) * spread * 0.55;
      const y = heightSpread + Math.sin(angle * 2.0 + radius * 0.7) * 0.22 * t + 0.2;

      // Slight cinematic tilt so the spiral reads strongly from the default angle
      const tilt = 0.34;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      out[i3] = x;
      out[i3 + 1] = y * cosT - z * sinT;
      out[i3 + 2] = y * sinT + z * cosT;
    } else {
      // Fibonacci outer halo dust
      const j = i;
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      const norm = rand();
      const y = (norm * 2 - 1) * 1.9;
      const rRing = Math.sqrt(Math.max(0, 1 - Math.pow(norm * 2 - 1, 2))) * (4.2 + rand() * 1.6);
      const theta = goldenAngle * j;
      out[i3] = Math.cos(theta) * rRing;
      out[i3 + 1] = y + 0.2;
      out[i3 + 2] = Math.sin(theta) * rRing;
    }
  }

  return out;
}

/**
 * 02 HELIX — Intertwined double-helix ribbon with connecting rungs.
 */
function generateHelix(count: number, rand: () => number): Float32Array {
  const out = new Float32Array(count * 3);
  const strandCount = Math.floor(count * 0.72);
  const rungCount = 26;
  const height = 7.4;
  const radius = 1.85;
  const turns = 2.6;

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    if (i < strandCount) {
      const strand = i % 2 === 0 ? 0 : Math.PI;
      const t = rand();
      const y = (t - 0.5) * height + 0.15;
      const angle = t * Math.PI * 2 * turns + strand;

      // Ribbon width and slight radial thickness
      const ribbonOffset = (rand() - 0.5) * 0.55;
      const thickOffset = (rand() - 0.5) * 0.16;
      const r = radius + thickOffset + Math.sin(t * Math.PI * 4.0) * 0.12;

      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;

      // Slight diagonal tilt for sculptural grace
      const tilt = 0.22;
      out[i3] = x * Math.cos(tilt) - y * Math.sin(tilt);
      out[i3 + 1] = x * Math.sin(tilt) + y * Math.cos(tilt) + ribbonOffset * 0.55;
      out[i3 + 2] = z + ribbonOffset * 0.22;
    } else {
      // Connecting rungs between the two strands
      const j = i - strandCount;
      const rungIdx = j % rungCount;
      const t = (rungIdx + 0.5) / rungCount;
      const y = (t - 0.5) * height + 0.15;
      const angle = t * Math.PI * 2 * turns;

      const lerp = rand(); // 0..1 across rung
      const r = radius + Math.sin(t * Math.PI * 4.0) * 0.12;
      const x1 = Math.cos(angle) * r;
      const z1 = Math.sin(angle) * r;
      const x2 = Math.cos(angle + Math.PI) * r;
      const z2 = Math.sin(angle + Math.PI) * r;

      const x = x1 + (x2 - x1) * lerp + (rand() - 0.5) * 0.06;
      const z = z1 + (z2 - z1) * lerp + (rand() - 0.5) * 0.06;
      const ry = y + (rand() - 0.5) * 0.07;

      const tilt = 0.22;
      out[i3] = x * Math.cos(tilt) - ry * Math.sin(tilt);
      out[i3 + 1] = x * Math.sin(tilt) + ry * Math.cos(tilt);
      out[i3 + 2] = z;
    }
  }

  return out;
}

/**
 * 03 DRIFT — Sweeping curved wind/nebula ribbon stream.
 */
function generateDrift(count: number, rand: () => number): Float32Array {
  const out = new Float32Array(count * 3);
  const ribbons = 4;

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const ribbon = i % ribbons;
    const t = rand() * 2 - 1; // -1..1 along stream length
    const v = (rand() - 0.5) * 2; // cross-ribbon width

    const phase = ribbon * 1.18;
    const x = t * 6.4;

    // Graceful S-curve spine with twist
    const spineY =
      Math.sin(t * 2.2 + phase * 0.55) * 1.35 +
      Math.cos(t * 3.8 - phase * 0.35) * 0.38 +
      0.25;
    const spineZ =
      Math.cos(t * 1.9 + phase * 0.7) * 1.65 +
      Math.sin(t * 3.1 + phase * 0.4) * 0.42;

    const twist = t * 2.4 + phase;
    const width = (0.48 + 0.36 * (1 - t * t * 0.55)) * v;
    const thickness = (rand() - 0.5) * (0.14 + 0.2 * Math.abs(t));

    // Taper smoothly at edges with delicate wisps
    const wisp = Math.pow(rand(), 2.2) * (rand() < 0.5 ? -1 : 1) * 0.42;

    out[i3] = x + wisp * 0.5;
    out[i3 + 1] = spineY + Math.cos(twist) * width + thickness;
    out[i3 + 2] = spineZ + Math.sin(twist) * width * 1.2 + thickness * 0.8;
  }

  return out;
}

/**
 * 04 SAND — Undulating hourglass / layered dune wave sheet.
 */
function generateSand(count: number, rand: () => number): Float32Array {
  const out = new Float32Array(count * 3);
  const sheetCount = Math.floor(count * 0.58);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    if (i < sheetCount) {
      // Layered undulating wind-carved dune ribbons
      const layers = 7;
      const layer = i % layers;
      const u = (rand() - 0.5) * 2; // -1..1
      const v = (rand() - 0.5) * 2; // -1..1

      const x = u * 5.8;
      const z = v * 3.8;
      const wave1 = Math.sin(x * 0.68 + layer * 0.45) * 0.82;
      const wave2 = Math.cos(z * 0.92 - x * 0.32 + layer * 0.28) * 0.54;
      const ridge = Math.sin(x * 1.6 + z * 1.2) * 0.16;
      const layerOffset = (layer - (layers - 1) * 0.5) * 0.24;

      const edgeFade = Math.max(0.15, 1.0 - (u * u * 0.28 + v * v * 0.24));
      out[i3] = x;
      out[i3 + 1] = (wave1 + wave2 + ridge) * edgeFade + layerOffset + 0.05;
      out[i3 + 2] = z;
    } else {
      // Floating hourglass waist rising gracefully from the dune center
      const h = (rand() - 0.5) * 2; // -1..1
      const angle = rand() * Math.PI * 2;
      const waist = 0.26 + Math.pow(Math.abs(h), 1.45) * 2.15;
      const r = waist + (rand() - 0.5) * 0.12;
      out[i3] = Math.cos(angle) * r;
      out[i3 + 1] = h * 2.55 + 0.45;
      out[i3 + 2] = Math.sin(angle) * r;
    }
  }

  return out;
}

/**
 * 05 LOOP — Continuous infinity Möbius loop with seamless transition back to 00.
 */
function generateLoop(count: number, rand: () => number): Float32Array {
  const out = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const u = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.01;
    // Skew slightly toward ribbon edges for a razor-sharp liquid chrome silhouette
    const rawV = rand() * 2 - 1;
    const v = Math.sign(rawV) * Math.pow(Math.abs(rawV), 0.72) * 0.88;

    // Lemniscate of Bernoulli-inspired 3D infinity curve
    const denom = 1.0 + Math.sin(u) * Math.sin(u) * 0.85;
    const scale = 4.35;
    const cx = (scale * Math.cos(u)) / denom;
    const cz = (scale * 0.62 * Math.sin(u) * Math.cos(u)) / denom;
    const cy = Math.sin(u) * 1.15;

    // Möbius half-twist along the loop (closes seamlessly after 2π)
    const halfTwist = u * 0.5;
    const ribbonX = Math.cos(halfTwist) * v * 0.62;
    const ribbonY = Math.sin(halfTwist) * v * 0.78;
    const ribbonZ = Math.sin(u + halfTwist) * v * 0.48;

    const jitter = (rand() - 0.5) * 0.06;

    out[i3] = cx + ribbonX + jitter;
    out[i3 + 1] = cy + ribbonY + jitter + 0.2;
    out[i3 + 2] = cz + ribbonZ + jitter;
  }

  return out;
}

export function createSculptureDatasets(): SculptureDatasets {
  const rand = mulberry32(20260530);

  const positions = [
    generateBegin(SCULPTURE_COUNT, rand),
    generateSpiral(SCULPTURE_COUNT, rand),
    generateHelix(SCULPTURE_COUNT, rand),
    generateDrift(SCULPTURE_COUNT, rand),
    generateSand(SCULPTURE_COUNT, rand),
    generateLoop(SCULPTURE_COUNT, rand),
  ];

  const seeds = new Float32Array(SCULPTURE_COUNT * 3);
  const sizes = new Float32Array(SCULPTURE_COUNT);
  const shades = new Float32Array(SCULPTURE_COUNT);

  for (let i = 0; i < SCULPTURE_COUNT; i++) {
    const i3 = i * 3;
    seeds[i3] = rand();
    seeds[i3 + 1] = rand();
    seeds[i3 + 2] = rand();

    // Mix of fine stardust and occasional larger specular bokeh beads
    const isHero = rand() > 0.92;
    sizes[i] = isHero ? 1.55 + rand() * 0.95 : 0.65 + rand() * 0.85;
    shades[i] = isHero ? 0.88 + rand() * 0.12 : 0.36 + rand() * 0.62;
  }

  return { positions, seeds, sizes, shades };
}

/**
 * Generates the dotted topographic dune grid (140 × 80 = 11,200 points)
 * positioned beneath the main sculpture.
 */
export function createDuneDataset(): { positions: Float32Array; uvs: Float32Array } {
  const total = DUNE_COLS * DUNE_ROWS;
  const positions = new Float32Array(total * 3);
  const uvs = new Float32Array(total * 2);

  const width = 46;
  const depth = 30;
  let idx = 0;

  for (let r = 0; r < DUNE_ROWS; r++) {
    const v = r / (DUNE_ROWS - 1);
    const z = (v - 0.5) * depth + 1.5;

    for (let c = 0; c < DUNE_COLS; c++) {
      const u = c / (DUNE_COLS - 1);
      const x = (u - 0.5) * width;

      const i3 = idx * 3;
      const i2 = idx * 2;
      positions[i3] = x;
      positions[i3 + 1] = -3.35;
      positions[i3 + 2] = z;

      uvs[i2] = u;
      uvs[i2 + 1] = v;
      idx++;
    }
  }

  return { positions, uvs };
}

/**
 * Generates ambient deep-space twinkling starfield (3,500 points).
 */
export function createStarfieldDataset(): {
  positions: Float32Array;
  sizes: Float32Array;
  phases: Float32Array;
} {
  const rand = mulberry32(991177);
  const positions = new Float32Array(STAR_COUNT * 3);
  const sizes = new Float32Array(STAR_COUNT);
  const phases = new Float32Array(STAR_COUNT);

  for (let i = 0; i < STAR_COUNT; i++) {
    const i3 = i * 3;
    const phi = Math.acos(1 - 2 * rand());
    const theta = rand() * Math.PI * 2;
    const radius = 16 + rand() * 34;

    positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = radius * Math.cos(phi) * 0.72 + 1.0;
    positions[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

    sizes[i] = 0.45 + Math.pow(rand(), 2.4) * 1.9;
    phases[i] = rand() * Math.PI * 2;
  }

  return { positions, sizes, phases };
}
