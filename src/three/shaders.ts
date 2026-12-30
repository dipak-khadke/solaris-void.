export const SCULPTURE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uTurbulence;
  uniform float uPointGlow;
  uniform float uExplode;
  uniform float uPixelRatio;
  uniform float uAudioLevel;
  uniform vec3 uPointer;
  uniform float uPointerActive;
  uniform int uInteractionMode; // 0: repel, 1: attract, 2: vortex, 3: ripple
  uniform vec4 uShockwaves[4]; // xyz = world origin, w = age (seconds, <0 inactive)

  attribute vec3 aTarget;
  attribute vec3 aSeed;
  attribute float aSize;
  attribute float aShade;

  varying float vShade;
  varying float vHighlight;
  varying float vDepth;
  varying float vBurst;

  vec3 hashDrift(vec3 p, float t) {
    float s1 = sin(p.y * 1.15 + t * 0.9 + p.z * 0.65);
    float s2 = cos(p.z * 1.10 - t * 0.8 + p.x * 0.70);
    float s3 = sin(p.x * 1.20 + t * 0.7 - p.y * 0.60);
    return vec3(s1, s2, s3);
  }

  void main() {
    // Smooth eased morph
    float m = smoothstep(0.0, 1.0, clamp(uMorph, 0.0, 1.0));
    vec3 pos = mix(position, aTarget, m);

    // Mid-transition nebula dispersion burst
    float burst = sin(m * 3.14159265);
    vec3 randDir = normalize(aSeed * 2.0 - 1.0 + vec3(0.0001));
    float swirlAngle = burst * (1.2 + aSeed.x * 1.8) * (aSeed.y > 0.5 ? 1.0 : -1.0);
    float cs = cos(swirlAngle);
    float sn = sin(swirlAngle);
    vec2 spunXZ = mat2(cs, -sn, sn, cs) * pos.xz;
    pos.xz = spunXZ;
    pos += randDir * burst * (0.65 + aSeed.z * 1.55);

    // Gentle curl-like ambient turbulence
    float turbAmp = (0.04 + uTurbulence * 0.42 + uAudioLevel * 0.35);
    vec3 flow = hashDrift(pos * 0.72 + aSeed * 1.8, uTime * (0.65 + aSeed.x * 0.35));
    pos += flow * turbAmp;

    // Explode / Reform radial dispersion
    float explodeEase = smoothstep(0.0, 1.0, uExplode);
    vec3 explodeDir = normalize(pos + randDir * 0.75 + vec3(0.0, 0.15, 0.0));
    pos += explodeDir * explodeEase * (3.2 + aSeed.y * 5.2);

    // Pointer force field (Repel / Attract / Vortex / Ripple)
    float highlight = 0.0;
    if (uPointerActive > 0.001) {
      vec3 toParticle = pos - uPointer;
      float dist = length(toParticle);
      float radius = 3.2;
      if (dist < radius && dist > 0.001) {
        float falloff = pow(1.0 - dist / radius, 1.8) * uPointerActive;
        vec3 dir = toParticle / dist;
        if (uInteractionMode == 0) {
          // Repel
          pos += dir * falloff * 1.35;
        } else if (uInteractionMode == 1) {
          // Attract
          pos -= dir * falloff * 1.1;
        } else if (uInteractionMode == 2) {
          // Vortex
          vec3 tangent = normalize(cross(vec3(0.0, 1.0, 0.0), dir) + vec3(0.0001));
          pos += tangent * falloff * 1.55;
          pos += dir * falloff * 0.18;
        } else {
          // Ripple
          float wave = sin(dist * 7.5 - uTime * 9.0) * 0.55;
          pos += dir * wave * falloff;
          pos.y += cos(dist * 6.0 - uTime * 7.5) * 0.35 * falloff;
        }
        highlight += falloff * 0.9;
      }
    }

    // Up to 4 simultaneous 3D click shockwaves
    for (int i = 0; i < 4; i++) {
      float age = uShockwaves[i].w;
      if (age >= 0.0 && age < 2.8) {
        vec3 origin = uShockwaves[i].xyz;
        vec3 dVec = pos - origin;
        float d = length(dVec);
        float waveRadius = age * 4.8;
        float ringWidth = 0.85 + age * 0.35;
        float ring = exp(-pow((d - waveRadius) / ringWidth, 2.0));
        float decay = 1.0 - age / 2.8;
        float impulse = ring * decay;
        vec3 pushDir = d > 0.001 ? dVec / d : vec3(0.0, 1.0, 0.0);
        pos += pushDir * impulse * 1.15;
        highlight += impulse * 1.25;
      }
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = max(1.2, -mvPosition.z);
    float baseSize = aSize * (16.0 + uPointGlow * 22.0 + highlight * 12.0 + uAudioLevel * 10.0);
    gl_PointSize = clamp((baseSize * uPixelRatio) / depth, 1.2, 42.0);

    // Subtle specular twinkle
    float twinkle = 0.86 + 0.14 * sin(uTime * 2.2 + aSeed.x * 40.0 + aSeed.y * 17.0);
    vShade = aShade * twinkle;
    vHighlight = clamp(highlight + burst * 0.35 + uAudioLevel * 0.4, 0.0, 1.5);
    vDepth = smoothstep(26.0, 4.0, depth);
    vBurst = burst;
  }
`;

export const SCULPTURE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorCore;
  uniform vec3 uColorMid;
  uniform vec3 uColorEdge;
  uniform float uPointGlow;

  varying float vShade;
  varying float vHighlight;
  varying float vDepth;
  varying float vBurst;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp bokeh center + soft additive halo
    float core = smoothstep(0.24, 0.0, d);
    float halo = pow(max(0.0, 1.0 - d * 2.0), 2.4);
    float alpha = (core * 0.82 + halo * (0.34 + uPointGlow * 0.24));

    vec3 baseCol = mix(uColorEdge, uColorMid, vShade);
    baseCol = mix(baseCol, uColorCore, clamp(core * 0.85 + vHighlight * 0.55 + vBurst * 0.2, 0.0, 1.0));

    float intensity = alpha * (0.35 + vDepth * 0.65) * (0.52 + vShade * 0.48 + vHighlight * 0.42);
    gl_FragColor = vec4(baseCol * (1.0 + vHighlight * 0.22), clamp(intensity, 0.0, 1.0));
  }
`;

export const DUNE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uDuneHeight;
  uniform float uPixelRatio;
  uniform vec3 uPointer;
  uniform float uPointerActive;
  uniform int uInteractionMode;
  uniform vec4 uShockwaves[4];

  attribute vec2 aUv;

  varying float vFade;
  varying float vCrest;
  varying float vHighlight;

  void main() {
    vec3 pos = position;

    // Rolling topographic wave landscape
    float w1 = sin(pos.x * 0.21 + uTime * 0.38) * cos(pos.z * 0.18 - uTime * 0.24);
    float w2 = sin((pos.x * 0.14 - pos.z * 0.26) + uTime * 0.31) * 0.65;
    float w3 = cos(length(pos.xz * 0.12) - uTime * 0.42) * 0.4;
    float elevation = (w1 + w2 + w3) * (0.18 + uDuneHeight * 1.15);
    pos.y += elevation;

    float highlight = 0.0;

    // Pointer interaction on dune surface
    if (uPointerActive > 0.001) {
      float dx = pos.x - uPointer.x;
      float dz = pos.z - uPointer.z;
      float dist = sqrt(dx * dx + dz * dz);
      float radius = 5.5;
      if (dist < radius) {
        float falloff = pow(1.0 - dist / radius, 2.0) * uPointerActive;
        if (uInteractionMode == 0) {
          pos.y -= falloff * 1.05;
        } else if (uInteractionMode == 1) {
          pos.y += falloff * 1.1;
        } else if (uInteractionMode == 2) {
          pos.y += sin(dist * 2.2 - uTime * 4.5) * falloff * 0.75;
        } else {
          pos.y += sin(dist * 3.8 - uTime * 8.0) * falloff * 0.85;
        }
        highlight += falloff * 0.85;
      }
    }

    // Shockwave ripples across terrain
    for (int i = 0; i < 4; i++) {
      float age = uShockwaves[i].w;
      if (age >= 0.0 && age < 2.8) {
        float dx = pos.x - uShockwaves[i].x;
        float dz = pos.z - uShockwaves[i].z;
        float d = sqrt(dx * dx + dz * dz);
        float waveRadius = age * 5.8;
        float ring = exp(-pow((d - waveRadius) / 1.15, 2.0));
        float decay = 1.0 - age / 2.8;
        pos.y += ring * decay * 1.25;
        highlight += ring * decay * 1.1;
      }
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = max(2.0, -mvPosition.z);
    gl_PointSize = clamp(((11.0 + highlight * 10.0) * uPixelRatio) / depth, 1.0, 10.0);

    // Soft elliptical radial horizon fade
    vec2 centered = (aUv - 0.5) * 2.0;
    float edge = 1.0 - smoothstep(0.45, 1.0, length(centered * vec2(0.92, 1.02)));
    vFade = edge;
    vCrest = smoothstep(-0.8, 1.2, elevation);
    vHighlight = clamp(highlight, 0.0, 1.0);
  }
`;

export const DUNE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uDuneColor;
  uniform vec3 uColorCore;

  varying float vFade;
  varying float vCrest;
  varying float vHighlight;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float soft = smoothstep(0.5, 0.1, d);
    vec3 col = mix(uDuneColor * 0.58, uColorCore, vCrest * 0.35 + vHighlight * 0.72);
    float alpha = soft * vFade * (0.14 + vCrest * 0.24 + vHighlight * 0.55);
    gl_FragColor = vec4(col, alpha);
  }
`;

export const STAR_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;

  attribute float aSize;
  attribute float aPhase;

  varying float vTwinkle;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = max(4.0, -mvPosition.z);
    float twinkle = 0.5 + 0.5 * sin(uTime * 1.1 + aPhase * 3.0);
    gl_PointSize = clamp((aSize * (16.0 + twinkle * 10.0) * uPixelRatio) / depth, 0.9, 4.5);
    vTwinkle = 0.32 + 0.68 * twinkle;
  }
`;

export const STAR_FRAGMENT_SHADER = /* glsl */ `
  varying float vTwinkle;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.05, d) * vTwinkle * 0.58;
    gl_FragColor = vec4(vec3(0.92, 0.95, 1.0), alpha);
  }
`;
