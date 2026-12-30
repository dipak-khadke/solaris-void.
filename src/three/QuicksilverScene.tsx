import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  CHAPTERS,
  PALETTE_PRESETS,
  type InteractionMode,
  type PaletteId,
  type WheelMode,
} from '../data/chapters';
import {
  createDuneDataset,
  createSculptureDatasets,
  createStarfieldDataset,
} from './geometry';
import {
  DUNE_FRAGMENT_SHADER,
  DUNE_VERTEX_SHADER,
  SCULPTURE_FRAGMENT_SHADER,
  SCULPTURE_VERTEX_SHADER,
  STAR_FRAGMENT_SHADER,
  STAR_VERTEX_SHADER,
} from './shaders';

export interface SceneParams {
  chapter: number;
  interactionMode: InteractionMode;
  wheelMode: WheelMode;
  palette: PaletteId;
  turbulence: number;
  duneHeight: number;
  morphSpeed: number;
  pointGlow: number;
  spinSpeed: number;
  exploded: boolean;
}

export interface TelemetryData {
  fps: number;
  morphPercent: number;
}

interface QuicksilverSceneProps {
  params: SceneParams;
  resetSignal: number;
  getAudioLevel: () => number;
  onShockwave: (intensity: number) => void;
  onTelemetry: (data: TelemetryData) => void;
  onWheelChapter: (delta: 1 | -1) => void;
}

const INTERACTION_TO_INT: Record<InteractionMode, number> = {
  repel: 0,
  attract: 1,
  vortex: 2,
  ripple: 3,
};

export function QuicksilverScene({
  params,
  resetSignal,
  getAudioLevel,
  onShockwave,
  onTelemetry,
  onWheelChapter,
}: QuicksilverSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Refs to avoid recreating the Three.js scene or re-rendering inside rAF
  const paramsRef = useRef<SceneParams>(params);
  const getAudioLevelRef = useRef(getAudioLevel);
  const onShockwaveRef = useRef(onShockwave);
  const onTelemetryRef = useRef(onTelemetry);
  const onWheelChapterRef = useRef(onWheelChapter);

  useEffect(() => {
    paramsRef.current = params;
  }, [params]);

  useEffect(() => {
    getAudioLevelRef.current = getAudioLevel;
    onShockwaveRef.current = onShockwave;
    onTelemetryRef.current = onTelemetry;
    onWheelChapterRef.current = onWheelChapter;
  }, [getAudioLevel, onShockwave, onTelemetry, onWheelChapter]);

  // Camera orbit reset trigger ref
  const resetCameraRef = useRef<() => void>(() => {});
  useEffect(() => {
    if (resetSignal > 0) {
      resetCameraRef.current();
    }
  }, [resetSignal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    // Scene & Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#030305');
    scene.fog = new THREE.FogExp2('#030305', 0.022);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 140);

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Datasets
    const sculptureData = createSculptureDatasets();
    const duneData = createDuneDataset();
    const starData = createStarfieldDataset();

    // Palette helper
    const getPalette = (id: PaletteId) =>
      PALETTE_PRESETS.find((p) => p.id === id) ?? PALETTE_PRESETS[0];
    const initPalette = getPalette(paramsRef.current.palette);

    // Shockwave pool (4 simultaneous vec4: xyz origin, w age)
    const shockwaves = [
      new THREE.Vector4(0, 0, 0, -1),
      new THREE.Vector4(0, 0, 0, -1),
      new THREE.Vector4(0, 0, 0, -1),
      new THREE.Vector4(0, 0, 0, -1),
    ];
    let nextShockwaveIdx = 0;

    // ------------------------------------------------------------------
    // 1. Sculpture Points (18,000)
    // ------------------------------------------------------------------
    const sculptureGeo = new THREE.BufferGeometry();
    const initialIdx = paramsRef.current.chapter;
    const posAttr = new THREE.BufferAttribute(
      new Float32Array(sculptureData.positions[initialIdx]),
      3
    );
    const targetAttr = new THREE.BufferAttribute(
      new Float32Array(sculptureData.positions[initialIdx]),
      3
    );

    sculptureGeo.setAttribute('position', posAttr);
    sculptureGeo.setAttribute('aTarget', targetAttr);
    sculptureGeo.setAttribute('aSeed', new THREE.BufferAttribute(sculptureData.seeds, 3));
    sculptureGeo.setAttribute('aSize', new THREE.BufferAttribute(sculptureData.sizes, 1));
    sculptureGeo.setAttribute('aShade', new THREE.BufferAttribute(sculptureData.shades, 1));

    const sculptureUniforms = {
      uTime: { value: 0 },
      uMorph: { value: 1 },
      uTurbulence: { value: paramsRef.current.turbulence },
      uPointGlow: { value: paramsRef.current.pointGlow },
      uExplode: { value: paramsRef.current.exploded ? 1 : 0 },
      uPixelRatio: { value: pixelRatio },
      uAudioLevel: { value: 0 },
      uPointer: { value: new THREE.Vector3(0, 0, 0) },
      uPointerActive: { value: 0 },
      uInteractionMode: { value: INTERACTION_TO_INT[paramsRef.current.interactionMode] },
      uShockwaves: { value: shockwaves },
      uColorCore: { value: new THREE.Color(initPalette.coreHex) },
      uColorMid: { value: new THREE.Color(initPalette.midHex) },
      uColorEdge: { value: new THREE.Color(initPalette.edgeHex) },
    };

    const sculptureMat = new THREE.ShaderMaterial({
      vertexShader: SCULPTURE_VERTEX_SHADER,
      fragmentShader: SCULPTURE_FRAGMENT_SHADER,
      uniforms: sculptureUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const sculpturePoints = new THREE.Points(sculptureGeo, sculptureMat);
    scene.add(sculpturePoints);

    // ------------------------------------------------------------------
    // 2. Dotted Topographic Dune Terrain (140×80 = 11,200)
    // ------------------------------------------------------------------
    const duneGeo = new THREE.BufferGeometry();
    duneGeo.setAttribute('position', new THREE.BufferAttribute(duneData.positions, 3));
    duneGeo.setAttribute('aUv', new THREE.BufferAttribute(duneData.uvs, 2));

    const duneUniforms = {
      uTime: { value: 0 },
      uDuneHeight: { value: paramsRef.current.duneHeight },
      uPixelRatio: { value: pixelRatio },
      uPointer: { value: new THREE.Vector3(0, -3.2, 0) },
      uPointerActive: { value: 0 },
      uInteractionMode: { value: INTERACTION_TO_INT[paramsRef.current.interactionMode] },
      uShockwaves: { value: shockwaves },
      uDuneColor: { value: new THREE.Color(initPalette.duneHex) },
      uColorCore: { value: new THREE.Color(initPalette.coreHex) },
    };

    const duneMat = new THREE.ShaderMaterial({
      vertexShader: DUNE_VERTEX_SHADER,
      fragmentShader: DUNE_FRAGMENT_SHADER,
      uniforms: duneUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const dunePoints = new THREE.Points(duneGeo, duneMat);
    scene.add(dunePoints);

    // ------------------------------------------------------------------
    // 3. Ambient Starfield (3,500)
    // ------------------------------------------------------------------
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starData.positions, 3));
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(starData.sizes, 1));
    starGeo.setAttribute('aPhase', new THREE.BufferAttribute(starData.phases, 1));

    const starUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
    };

    const starMat = new THREE.ShaderMaterial({
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      uniforms: starUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    // ------------------------------------------------------------------
    // Morph, Camera Orbit, Pointer & Shockwave State
    // ------------------------------------------------------------------
    let activeChapter = initialIdx;
    let morphProgress = 1;
    let explodeValue = paramsRef.current.exploded ? 1 : 0;

    // Color smoothing targets
    const targetCoreColor = new THREE.Color(initPalette.coreHex);
    const targetMidColor = new THREE.Color(initPalette.midHex);
    const targetEdgeColor = new THREE.Color(initPalette.edgeHex);
    const targetDuneColor = new THREE.Color(initPalette.duneHex);

    // Orbit state (spherical angles with inertia)
    const initCam = CHAPTERS[initialIdx].camera;
    let yaw = initCam.yaw;
    let pitch = initCam.pitch;
    let distance = initCam.distance;
    let targetY = initCam.targetY;

    let targetYaw = initCam.yaw;
    let targetPitch = initCam.pitch;
    let targetDistance = initCam.distance;
    let targetLookY = initCam.targetY;

    let userYawOffset = 0;
    let userPitchOffset = 0;
    let userZoomOffset = 0;
    let targetUserYawOffset = 0;
    let targetUserPitchOffset = 0;
    let targetUserZoomOffset = 0;

    resetCameraRef.current = () => {
      targetUserYawOffset = 0;
      targetUserPitchOffset = 0;
      targetUserZoomOffset = 0;
    };

    // Raycasting helpers
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    const hitPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const planeNormal = new THREE.Vector3();
    const worldPointer = new THREE.Vector3();
    const localPointer = new THREE.Vector3();
    let pointerInside = false;
    let pointerStrength = 0;

    // Drag / click tracking
    let isDragging = false;
    let dragMoved = false;
    let lastX = 0;
    let lastY = 0;

    const triggerShockwave = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
      camera.getWorldDirection(planeNormal);
      hitPlane.setFromNormalAndCoplanarPoint(planeNormal, new THREE.Vector3(0, 0.2, 0));

      const hit = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(hitPlane, hit)) {
        // Transform into sculpture local space so shockwave follows rotation cleanly
        const localHit = sculpturePoints.worldToLocal(hit.clone());
        const slot = shockwaves[nextShockwaveIdx];
        slot.set(localHit.x, localHit.y, localHit.z, 0.0);
        nextShockwaveIdx = (nextShockwaveIdx + 1) % 4;
        onShockwaveRef.current(0.85);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragMoved = false;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerInside = true;

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
          dragMoved = true;
        }
        targetUserYawOffset -= dx * 0.0052;
        targetUserPitchOffset = THREE.MathUtils.clamp(
          targetUserPitchOffset + dy * 0.0042,
          -0.65,
          0.78
        );
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging && !dragMoved) {
        triggerShockwave(e.clientX, e.clientY);
      }
      isDragging = false;
    };

    const onPointerLeave = () => {
      pointerInside = false;
      isDragging = false;
    };

    // Wheel handler (either zoom or chapter step depending on LAB toggle)
    let wheelCooldown = 0;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const mode = paramsRef.current.wheelMode;
      if (mode === 'zoom') {
        targetUserZoomOffset = THREE.MathUtils.clamp(
          targetUserZoomOffset + e.deltaY * 0.0045,
          -4.2,
          7.5
        );
      } else {
        const now = performance.now();
        if (now - wheelCooldown < 560) return;
        if (Math.abs(e.deltaY) > 18) {
          wheelCooldown = now;
          onWheelChapterRef.current(e.deltaY > 0 ? 1 : -1);
        }
      }
    };

    // Resize handler
    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const pr = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(pr);
      renderer.setSize(w, h);
      sculptureUniforms.uPixelRatio.value = pr;
      duneUniforms.uPixelRatio.value = pr;
      starUniforms.uPixelRatio.value = pr;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointerleave', onPointerLeave);
    dom.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', onResize);

    // ------------------------------------------------------------------
    // Animation Loop (Zero React re-renders inside rAF)
    // ------------------------------------------------------------------
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let fpsAccumulator = 0;
    let fpsFrames = 0;
    let lastTelemetryPush = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      const p = paramsRef.current;

      // Detect chapter change -> start smooth morph from current blended positions
      if (p.chapter !== activeChapter) {
        const currentPos = posAttr.array as Float32Array;
        const currentTarget = targetAttr.array as Float32Array;
        const m = morphProgress * morphProgress * (3 - 2 * morphProgress);
        for (let i = 0; i < currentPos.length; i++) {
          currentPos[i] = currentPos[i] + (currentTarget[i] - currentPos[i]) * m;
        }
        posAttr.needsUpdate = true;

        const nextPositions = sculptureData.positions[p.chapter];
        currentTarget.set(nextPositions);
        targetAttr.needsUpdate = true;

        activeChapter = p.chapter;
        morphProgress = 0;

        const camPose = CHAPTERS[activeChapter].camera;
        targetYaw = camPose.yaw;
        targetPitch = camPose.pitch;
        targetDistance = camPose.distance;
        targetLookY = camPose.targetY;
      }

      // Advance morph
      if (morphProgress < 1) {
        const speed = 0.35 + p.morphSpeed * 0.95;
        morphProgress = Math.min(1, morphProgress + dt * speed);
      }

      // Smooth explode toggle
      const explodeGoal = p.exploded ? 1 : 0;
      explodeValue = THREE.MathUtils.lerp(explodeValue, explodeGoal, 1 - Math.exp(-dt * 3.8));

      // Smooth palette color transitions
      const pal = getPalette(p.palette);
      targetCoreColor.set(pal.coreHex);
      targetMidColor.set(pal.midHex);
      targetEdgeColor.set(pal.edgeHex);
      targetDuneColor.set(pal.duneHex);
      const colorLerp = 1 - Math.exp(-dt * 4.2);
      sculptureUniforms.uColorCore.value.lerp(targetCoreColor, colorLerp);
      sculptureUniforms.uColorMid.value.lerp(targetMidColor, colorLerp);
      sculptureUniforms.uColorEdge.value.lerp(targetEdgeColor, colorLerp);
      duneUniforms.uDuneColor.value.lerp(targetDuneColor, colorLerp);
      duneUniforms.uColorCore.value.lerp(targetCoreColor, colorLerp);

      // Update shockwave ages
      for (let i = 0; i < 4; i++) {
        if (shockwaves[i].w >= 0) {
          shockwaves[i].w += dt;
          if (shockwaves[i].w > 2.9) {
            shockwaves[i].w = -1;
          }
        }
      }

      // Subtle continuous sculpture spin
      sculpturePoints.rotation.y += dt * (0.06 + p.spinSpeed * 0.34);

      // Gentle starfield parallax rotation
      starPoints.rotation.y = elapsed * 0.012;
      starPoints.rotation.x = Math.sin(elapsed * 0.08) * 0.03;

      // Smooth damped camera orbit
      const camDamp = 1 - Math.exp(-dt * 3.2);
      yaw = THREE.MathUtils.lerp(yaw, targetYaw, camDamp);
      pitch = THREE.MathUtils.lerp(pitch, targetPitch, camDamp);
      distance = THREE.MathUtils.lerp(distance, targetDistance, camDamp);
      targetY = THREE.MathUtils.lerp(targetY, targetLookY, camDamp);

      const userDamp = 1 - Math.exp(-dt * 6.5);
      userYawOffset = THREE.MathUtils.lerp(userYawOffset, targetUserYawOffset, userDamp);
      userPitchOffset = THREE.MathUtils.lerp(userPitchOffset, targetUserPitchOffset, userDamp);
      userZoomOffset = THREE.MathUtils.lerp(userZoomOffset, targetUserZoomOffset, userDamp);

      const finalYaw = yaw + userYawOffset + Math.sin(elapsed * 0.17) * 0.04;
      const finalPitch = THREE.MathUtils.clamp(
        pitch + userPitchOffset + Math.cos(elapsed * 0.13) * 0.02,
        -0.38,
        1.05
      );
      const finalDist = THREE.MathUtils.clamp(distance + userZoomOffset, 4.8, 19.5);

      camera.position.set(
        Math.sin(finalYaw) * Math.cos(finalPitch) * finalDist,
        Math.sin(finalPitch) * finalDist + targetY + 0.15,
        Math.cos(finalYaw) * Math.cos(finalPitch) * finalDist
      );
      camera.lookAt(0, targetY, 0);

      // Raycast pointer onto view-aligned plane for smooth 3D interaction
      const targetPointerStrength = pointerInside && !isDragging ? 1 : 0;
      pointerStrength = THREE.MathUtils.lerp(
        pointerStrength,
        targetPointerStrength,
        1 - Math.exp(-dt * 8.0)
      );

      if (pointerInside) {
        raycaster.setFromCamera(pointerNdc, camera);
        camera.getWorldDirection(planeNormal);
        hitPlane.setFromNormalAndCoplanarPoint(planeNormal, new THREE.Vector3(0, 0.2, 0));
        if (raycaster.ray.intersectPlane(hitPlane, worldPointer)) {
          localPointer.copy(worldPointer);
          sculpturePoints.worldToLocal(localPointer);
          sculptureUniforms.uPointer.value.lerp(localPointer, 1 - Math.exp(-dt * 12));
          duneUniforms.uPointer.value.lerp(worldPointer, 1 - Math.exp(-dt * 12));
        }
      }

      // Live audio FFT level
      const audioLevel = getAudioLevelRef.current();

      // Update uniforms
      const modeInt = INTERACTION_TO_INT[p.interactionMode];
      sculptureUniforms.uTime.value = elapsed;
      sculptureUniforms.uMorph.value = morphProgress;
      sculptureUniforms.uTurbulence.value = p.turbulence;
      sculptureUniforms.uPointGlow.value = p.pointGlow;
      sculptureUniforms.uExplode.value = explodeValue;
      sculptureUniforms.uAudioLevel.value = audioLevel;
      sculptureUniforms.uPointerActive.value = pointerStrength;
      sculptureUniforms.uInteractionMode.value = modeInt;

      duneUniforms.uTime.value = elapsed;
      duneUniforms.uDuneHeight.value = p.duneHeight;
      duneUniforms.uPointerActive.value = pointerStrength;
      duneUniforms.uInteractionMode.value = modeInt;

      starUniforms.uTime.value = elapsed;

      renderer.render(scene, camera);

      // Throttled telemetry push (~4 Hz)
      fpsAccumulator += dt;
      fpsFrames += 1;
      if (now - lastTelemetryPush > 260) {
        const fps = Math.round(fpsFrames / Math.max(0.001, fpsAccumulator));
        fpsAccumulator = 0;
        fpsFrames = 0;
        lastTelemetryPush = now;
        onTelemetryRef.current({
          fps: Math.min(120, Math.max(1, fps)),
          morphPercent: Math.round(morphProgress * 100),
        });
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointerleave', onPointerLeave);
      dom.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);

      sculptureGeo.dispose();
      sculptureMat.dispose();
      duneGeo.dispose();
      duneMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();

      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full cursor-grab active:cursor-grabbing select-none touch-none"
      aria-label="Quicksilver interactive 3D particle canvas"
    />
  );
}
