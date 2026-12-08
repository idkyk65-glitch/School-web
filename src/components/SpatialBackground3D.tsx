import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildSpatialSculptures } from './spatial/buildSculptures';
import {
  computeElementNormalizedCenter,
  computePointerParallax,
  computeScrollChoreography,
  emitSpatialHover,
  SpatialHoverDetail,
  SpatialHoverMood,
  subscribeSpatialHover,
} from '../utils/spatial3d';

// Pre-allocated math scratch objects outside render loop (zero GC)
const _scratchObj = new THREE.Object3D();
const _scratchLookAt = new THREE.Vector3();
const _scratchHoverColor = new THREE.Color();
const _colorGold = new THREE.Color('#FACC15');
const _colorRoyal = new THREE.Color('#2563EB');
const _colorNavy = new THREE.Color('#0B1D42');

function detectSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function resolveMoodForElement(el: HTMLElement): SpatialHoverMood {
  const explicit = el.dataset.spatialMood;
  if (explicit === 'gold' || explicit === 'royal' || explicit === 'navy') {
    return explicit;
  }
  if (el.tagName === 'A') return 'royal';
  if (el.tagName === 'BUTTON') return 'gold';
  return 'royal';
}

export function SpatialBackground3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    const container = containerRef.current;
    if (!mount || !container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = false;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    mount.appendChild(canvas);

    // Scene & atmospheric studio horizon
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf4f7ff, 0.026);

    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      80
    );
    camera.position.set(0, 0.2, 11.8);

    // Mandatory Studio Reflection Map (RoomEnvironment) on all devices
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Warm/cool 3-point studio lighting + interactive hover accent light
    const hemiLight = new THREE.HemisphereLight(0xdceaff, 0xf2e4c4, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5d6, 2.25);
    keyLight.position.set(6, 9, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x2563eb, 1.2);
    rimLight.position.set(-7, -3, -5);
    scene.add(rimLight);

    const hoverAccentLight = new THREE.PointLight(0xfacc15, 0.9, 18, 1.6);
    hoverAccentLight.position.set(2, 1, 4);
    scene.add(hoverAccentLight);

    const bundle = buildSpatialSculptures(isSoftwareGl);
    scene.add(bundle.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Mutable runtime telemetry (zero React re-renders!)
    let targetScrollProgress = 0;
    let smoothedScrollProgress = 0;
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;
    let lastScrollTime = performance.now();

    let pointerNx = 0;
    let pointerNy = 0;
    let smoothedNx = 0;
    let smoothedNy = 0;

    let hoverDetail: SpatialHoverDetail = {
      active: false,
      nx: 0,
      ny: 0,
      mood: 'gold',
    };
    let smoothedHoverStrength = 0;
    let smoothedHoverNx = 0;
    let smoothedHoverNy = 0;
    let accumulatedSpin = 0;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const now = performance.now();
      const dtSec = Math.max(0.016, (now - lastScrollTime) / 1000);
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY;
      scrollVelocity = Math.max(-3500, Math.min(3500, deltaY / dtSec));
      lastScrollY = currentY;
      lastScrollTime = now;
      targetScrollProgress = Math.max(0, Math.min(1, currentY / maxScroll));
      container.dataset.scrollProgress = targetScrollProgress.toFixed(3);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerNx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointerNy = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    };

    // Global hover detection across any interactive element (buttons, links, cards)
    const INTERACTIVE_SELECTOR =
      'a, button, article, [data-tilt-3d], input, select, textarea';
    const onPointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;
      if (!interactive) return;
      const rect = interactive.getBoundingClientRect();
      const { nx, ny } = computeElementNormalizedCenter(
        rect,
        window.innerWidth,
        window.innerHeight
      );
      emitSpatialHover({
        active: true,
        nx,
        ny,
        mood: resolveMoodForElement(interactive),
      });
    };

    const onPointerOut = (e: PointerEvent) => {
      const related = e.relatedTarget as HTMLElement | null;
      if (related && related.closest(INTERACTIVE_SELECTOR)) return;
      emitSpatialHover({
        active: false,
        nx: 0,
        ny: 0,
        mood: 'gold',
      });
    };

    const unsubHover = subscribeSpatialHover((detail) => {
      hoverDetail = detail;
      container.dataset.hoverActive = detail.active ? 'true' : 'false';
      container.dataset.hoverMood = detail.mood;
    });

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
    };

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('pointerout', onPointerOut, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    canvas.addEventListener('webglcontextlost', onContextLost);

    updateScrollTarget();

    // Animation loop with exponential damping and software-WebGL afterDraw pacing
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = now * 0.001;

      // Decay instantaneous scroll velocity smoothly
      scrollVelocity = THREE.MathUtils.damp(scrollVelocity, 0, 5.5, dt);
      smoothedScrollProgress = THREE.MathUtils.damp(
        smoothedScrollProgress,
        targetScrollProgress,
        6.5,
        dt
      );

      smoothedNx = THREE.MathUtils.damp(smoothedNx, pointerNx, 5.0, dt);
      smoothedNy = THREE.MathUtils.damp(smoothedNy, pointerNy, 5.0, dt);

      smoothedHoverStrength = THREE.MathUtils.damp(
        smoothedHoverStrength,
        hoverDetail.active ? 1 : 0,
        7.5,
        dt
      );
      smoothedHoverNx = THREE.MathUtils.damp(
        smoothedHoverNx,
        hoverDetail.nx,
        6.0,
        dt
      );
      smoothedHoverNy = THREE.MathUtils.damp(
        smoothedHoverNy,
        hoverDetail.ny,
        6.0,
        dt
      );

      const choreo = computeScrollChoreography(
        smoothedScrollProgress,
        scrollVelocity
      );
      const parallax = computePointerParallax({
        nx: smoothedNx,
        ny: smoothedNy,
        hoverActive: smoothedHoverStrength > 0.02,
        hoverNx: smoothedHoverNx,
        hoverNy: smoothedHoverNy,
        hoverStrength: smoothedHoverStrength,
      });

      accumulatedSpin += dt * (0.28 + Math.abs(choreo.velocitySpinBoost) * 1.4);

      // Update Camera
      camera.position.set(
        choreo.cameraPos[0] + parallax.cameraOffsetX,
        choreo.cameraPos[1] + parallax.cameraOffsetY,
        choreo.cameraPos[2]
      );
      _scratchLookAt.set(
        choreo.cameraLookAt[0],
        choreo.cameraLookAt[1],
        choreo.cameraLookAt[2]
      );
      camera.lookAt(_scratchLookAt);

      // Responsive scale on narrower viewports so 3D centerpiece frames gracefully
      const viewportFactor = window.innerWidth < 768 ? 0.72 : 1.0;

      // Update Hero Kinetic Armillary
      bundle.armillaryGroup.position.set(
        choreo.sculpturePos[0] * viewportFactor + parallax.magneticShiftX,
        choreo.sculpturePos[1] +
          parallax.magneticShiftY +
          (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.9) * 0.14),
        choreo.sculpturePos[2]
      );
      bundle.armillaryGroup.rotation.set(
        choreo.sculptureRotX + parallax.sculptureTiltX,
        choreo.sculptureRotY + parallax.sculptureTiltY + accumulatedSpin * 0.45,
        Math.sin(elapsed * 0.4) * 0.08
      );
      bundle.armillaryGroup.scale.setScalar(
        choreo.sculptureScale * viewportFactor * (1 + 0.06 * smoothedHoverStrength)
      );

      // Independent kinetic gimbal ring rotations (expanded slightly on hover)
      const ringScale = parallax.ringExpansion;
      bundle.outerRing.scale.setScalar(ringScale);
      bundle.outerRing.rotation.z = elapsed * 0.22 + choreo.velocitySpinBoost * 0.6;
      bundle.midRing.rotation.x = Math.PI / 4 + elapsed * 0.35;
      bundle.midRing.rotation.y = Math.PI / 6 - elapsed * 0.25;
      bundle.innerRing.rotation.y = Math.PI / 3 + elapsed * 0.55;
      bundle.innerRing.rotation.z = elapsed * 0.32;

      bundle.coreCrystal.rotation.y = -elapsed * 0.65;
      bundle.coreCrystal.rotation.x = elapsed * 0.4;
      bundle.coreCage.rotation.y = elapsed * 0.45;
      bundle.coreCage.rotation.z = -elapsed * 0.3;

      // Satellite Artifact A: STEM Orbital Atom (Upper-left flank)
      const spread = choreo.orbitSpread;
      bundle.atomGroup.position.set(
        -5.05 * spread * viewportFactor - parallax.magneticShiftX * 0.35,
        2.35 + Math.cos(elapsed * 0.75) * 0.2 - smoothedScrollProgress * 1.4,
        -1.35 + Math.sin(smoothedScrollProgress * Math.PI) * 0.8
      );
      bundle.atomGroup.rotation.y = elapsed * 0.38 + parallax.sculptureTiltY * 0.5;
      bundle.atomGroup.rotation.x = parallax.sculptureTiltX * 0.5;
      bundle.atomOrbitRings.forEach((ring, i) => {
        ring.rotation.z += dt * (0.65 + i * 0.28 + Math.abs(choreo.velocitySpinBoost));
      });

      // Satellite Artifact B: Architectural Prism (Lower-left flank / Hero lower fold)
      bundle.prismGroup.position.set(
        -4.35 * spread * viewportFactor + parallax.magneticShiftX * 0.3,
        -2.95 + Math.sin(elapsed * 0.85 + 1.2) * 0.16 + smoothedScrollProgress * 1.6,
        -0.95
      );
      bundle.prismGroup.rotation.y = -elapsed * 0.42 + smoothedScrollProgress * 3.0;
      bundle.prismHalo.rotation.z = elapsed * 0.9;

      // Satellite Artifact C: Sweeping Golden Ribbon Helix (Lower-right flank / Hero lower fold)
      bundle.helixGroup.position.set(
        4.45 * spread * viewportFactor - parallax.magneticShiftX * 0.35,
        -2.95 + Math.cos(elapsed * 0.8 + 0.5) * 0.18 + smoothedScrollProgress * 1.5,
        -1.15
      );
      bundle.helixGroup.rotation.y = elapsed * 0.5 + smoothedScrollProgress * 2.5;
      bundle.helixGroup.rotation.x = Math.sin(elapsed * 0.5) * 0.2;

      // Hover accent light follows hovered UI element and shifts mood color
      _scratchHoverColor.copy(
        hoverDetail.mood === 'navy'
          ? _colorNavy
          : hoverDetail.mood === 'royal'
          ? _colorRoyal
          : _colorGold
      );
      hoverAccentLight.color.lerp(_scratchHoverColor, 0.12);
      hoverAccentLight.intensity =
        0.95 * choreo.accentIntensity + smoothedHoverStrength * 2.2;
      hoverAccentLight.position.set(
        smoothedHoverNx * 5.0 + bundle.armillaryGroup.position.x * 0.35,
        smoothedHoverNy * 3.0,
        4.5
      );

      // Instanced micro-facets subtle orbital drift & scroll parallax
      if (!prefersReducedMotion) {
        const scrollShiftY = smoothedScrollProgress * 3.2;
        for (let i = 0; i < bundle.moteBaseTransforms.length; i++) {
          const base = bundle.moteBaseTransforms[i];
          const t = elapsed * base.speed + base.phase;
          _scratchObj.position.set(
            base.x + Math.sin(t) * 0.22 + smoothedNx * 0.35,
            base.y + Math.cos(t * 0.8) * 0.25 + ((scrollShiftY + base.phase) % 2.4) * 0.35,
            base.z
          );
          _scratchObj.rotation.set(t * base.rotSpeed, t * 0.6, base.phase);
          _scratchObj.scale.setScalar(
            base.scale * (1 + 0.22 * smoothedHoverStrength)
          );
          _scratchObj.updateMatrix();
          bundle.motesMesh.setMatrixAt(i, _scratchObj.matrix);
        }
        bundle.motesMesh.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (disposed) return;
      renderFrame(performance.now());
      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (prefersReducedMotion) {
      renderFrame(performance.now());
      const onReducedScroll = () => renderFrame(performance.now());
      window.addEventListener('scroll', onReducedScroll, { passive: true });
      return () => {
        disposed = true;
        window.removeEventListener('scroll', onReducedScroll);
        unsubHover();
        window.removeEventListener('scroll', updateScrollTarget);
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerover', onPointerOver);
        document.removeEventListener('pointerout', onPointerOut);
        window.removeEventListener('resize', onResize);
        canvas.removeEventListener('webglcontextlost', onContextLost);
        bundle.dispose();
        envTarget.dispose();
        renderer.dispose();
        if (canvas.parentNode === mount) mount.removeChild(canvas);
      };
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      unsubHover();
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerout', onPointerOut);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      bundle.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (canvas.parentNode === mount) {
        mount.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="spatial-3d-canvas"
      data-hover-active="false"
      data-scroll-progress="0.000"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[radial-gradient(ellipse_at_top_right,#EEF4FF_0%,#F8FAFF_48%,#FFFDF7_100%)]"
    >
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
}
