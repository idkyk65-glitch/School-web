export type SpatialHoverMood = 'gold' | 'royal' | 'navy';

export interface SpatialWaypoint {
  progress: number;
  cameraPos: [number, number, number];
  cameraLookAt: [number, number, number];
  sculpturePos: [number, number, number];
  sculptureRotY: number;
  sculptureRotX: number;
  sculptureScale: number;
  orbitSpread: number;
  accentIntensity: number;
}

export interface SpatialChoreographyState {
  cameraPos: [number, number, number];
  cameraLookAt: [number, number, number];
  sculpturePos: [number, number, number];
  sculptureRotY: number;
  sculptureRotX: number;
  sculptureScale: number;
  orbitSpread: number;
  accentIntensity: number;
  velocitySpinBoost: number;
}

export interface PointerParallaxInput {
  nx: number; // [-1, 1]
  ny: number; // [-1, 1]
  hoverActive: boolean;
  hoverNx: number; // [-1, 1]
  hoverNy: number; // [-1, 1]
  hoverStrength: number; // [0, 1]
}

export interface PointerParallaxOutput {
  cameraOffsetX: number;
  cameraOffsetY: number;
  sculptureTiltX: number;
  sculptureTiltY: number;
  magneticShiftX: number;
  magneticShiftY: number;
  ringExpansion: number;
}

export interface TiltTransformResult {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  scale: number;
}

export interface SpatialHoverDetail {
  active: boolean;
  nx: number;
  ny: number;
  mood: SpatialHoverMood;
}

export const SPATIAL_WAYPOINTS: readonly SpatialWaypoint[] = [
  {
    progress: 0.0,
    cameraPos: [0, 0.2, 11.8],
    cameraLookAt: [0, 0, 0],
    sculpturePos: [5.25, 2.05, -0.5],
    sculptureRotY: 0.4,
    sculptureRotX: 0.24,
    sculptureScale: 0.92,
    orbitSpread: 1.0,
    accentIntensity: 0.9,
  },
  {
    progress: 0.16,
    cameraPos: [-0.45, 0.2, 11.2],
    cameraLookAt: [0.2, -0.05, 0],
    sculpturePos: [-5.15, 0.25, -0.9],
    sculptureRotY: 1.55,
    sculptureRotX: 0.38,
    sculptureScale: 0.98,
    orbitSpread: 1.12,
    accentIntensity: 1.0,
  },
  {
    progress: 0.34,
    cameraPos: [0.45, -0.2, 10.8],
    cameraLookAt: [-0.2, 0.05, 0],
    sculpturePos: [5.05, -0.25, -0.7],
    sculptureRotY: 2.8,
    sculptureRotX: -0.22,
    sculptureScale: 1.02,
    orbitSpread: 1.18,
    accentIntensity: 1.12,
  },
  {
    progress: 0.54,
    cameraPos: [-0.3, 0.35, 11.2],
    cameraLookAt: [0.1, -0.1, 0],
    sculpturePos: [-4.95, 0.35, -0.9],
    sculptureRotY: 4.1,
    sculptureRotX: 0.32,
    sculptureScale: 0.96,
    orbitSpread: 1.15,
    accentIntensity: 1.05,
  },
  {
    progress: 0.74,
    cameraPos: [0.4, 0.1, 10.9],
    cameraLookAt: [-0.15, 0, 0],
    sculpturePos: [5.1, 0.2, -0.8],
    sculptureRotY: 5.35,
    sculptureRotX: -0.18,
    sculptureScale: 1.0,
    orbitSpread: 1.16,
    accentIntensity: 1.08,
  },
  {
    progress: 1.0,
    cameraPos: [0, 0.15, 11.8],
    cameraLookAt: [0, 0, 0],
    sculpturePos: [-5.0, -0.15, -1.0],
    sculptureRotY: 6.4,
    sculptureRotX: 0.2,
    sculptureScale: 0.92,
    orbitSpread: 1.04,
    accentIntensity: 0.95,
  },
];

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

export function lerp(a: number, b: number, t: number): number {
  if (t <= 0) return a;
  if (t >= 1) return b;
  return a + (b - a) * t;
}

export function smoothstep01(t: number): number {
  const c = clampNumber(t, 0, 1);
  return c * c * (3 - 2 * c);
}

function lerpVec3(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

export function computeScrollChoreography(
  scrollProgress: number,
  scrollVelocity = 0
): SpatialChoreographyState {
  const p = clampNumber(scrollProgress, 0, 1);
  const waypoints = SPATIAL_WAYPOINTS;

  let lower = waypoints[0];
  let upper = waypoints[waypoints.length - 1];

  for (let i = 0; i < waypoints.length - 1; i++) {
    if (p >= waypoints[i].progress && p <= waypoints[i + 1].progress) {
      lower = waypoints[i];
      upper = waypoints[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, upper.progress - lower.progress);
  const localT = smoothstep01((p - lower.progress) / span);

  const clampedVelocity = clampNumber(scrollVelocity, -4000, 4000);
  const velocitySpinBoost = clampedVelocity * 0.00085;

  return {
    cameraPos: lerpVec3(lower.cameraPos, upper.cameraPos, localT),
    cameraLookAt: lerpVec3(lower.cameraLookAt, upper.cameraLookAt, localT),
    sculpturePos: lerpVec3(lower.sculpturePos, upper.sculpturePos, localT),
    sculptureRotY: lerp(lower.sculptureRotY, upper.sculptureRotY, localT),
    sculptureRotX: lerp(lower.sculptureRotX, upper.sculptureRotX, localT),
    sculptureScale: lerp(lower.sculptureScale, upper.sculptureScale, localT),
    orbitSpread: lerp(lower.orbitSpread, upper.orbitSpread, localT),
    accentIntensity: lerp(lower.accentIntensity, upper.accentIntensity, localT),
    velocitySpinBoost,
  };
}

export function computePointerParallax(
  input: PointerParallaxInput
): PointerParallaxOutput {
  const nx = clampNumber(input.nx, -1, 1);
  const ny = clampNumber(input.ny, -1, 1);
  const hoverNx = clampNumber(input.hoverNx, -1, 1);
  const hoverNy = clampNumber(input.hoverNy, -1, 1);
  const strength = input.hoverActive ? clampNumber(input.hoverStrength, 0, 1) : 0;

  return {
    cameraOffsetX: nx * 0.72 + hoverNx * 0.28 * strength,
    cameraOffsetY: ny * 0.45 + hoverNy * 0.2 * strength,
    sculptureTiltX: -ny * 0.34 - hoverNy * 0.22 * strength,
    sculptureTiltY: nx * 0.46 + hoverNx * 0.32 * strength,
    magneticShiftX: hoverNx * 0.55 * strength,
    magneticShiftY: hoverNy * 0.38 * strength,
    ringExpansion: 1 + 0.16 * strength,
  };
}

export function computeTiltTransform(
  relX: number,
  relY: number,
  maxDeg = 7,
  active = true
): TiltTransformResult {
  if (!active) {
    return {
      rotateX: 0,
      rotateY: 0,
      glareX: 50,
      glareY: 50,
      scale: 1,
    };
  }
  const cx = clampNumber(relX, 0, 1);
  const cy = clampNumber(relY, 0, 1);
  const dx = (cx - 0.5) * 2; // [-1, 1]
  const dy = (cy - 0.5) * 2; // [-1, 1]
  const clampedMax = clampNumber(maxDeg, 0, 20);

  return {
    rotateX: Number((-dy * clampedMax).toFixed(3)),
    rotateY: Number((dx * clampedMax).toFixed(3)),
    glareX: Number((cx * 100).toFixed(2)),
    glareY: Number((cy * 100).toFixed(2)),
    scale: 1.015,
  };
}

// Lightweight global spatial hover channel (zero React re-renders on hover)
type SpatialHoverListener = (detail: SpatialHoverDetail) => void;
const hoverListeners = new Set<SpatialHoverListener>();

let currentHoverDetail: SpatialHoverDetail = {
  active: false,
  nx: 0,
  ny: 0,
  mood: 'gold',
};

export function emitSpatialHover(detail: SpatialHoverDetail): void {
  currentHoverDetail = detail;
  hoverListeners.forEach((listener) => listener(detail));
}

export function subscribeSpatialHover(
  listener: SpatialHoverListener
): () => void {
  hoverListeners.add(listener);
  listener(currentHoverDetail);
  return () => {
    hoverListeners.delete(listener);
  };
}

export function computeElementNormalizedCenter(
  rect: Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>,
  viewportWidth: number,
  viewportHeight: number
): { nx: number; ny: number } {
  const safeW = Math.max(1, viewportWidth);
  const safeH = Math.max(1, viewportHeight);
  const centerX = rect.left + rect.width * 0.5;
  const centerY = rect.top + rect.height * 0.5;
  const nx = clampNumber((centerX / safeW) * 2 - 1, -1, 1);
  const ny = clampNumber(-((centerY / safeH) * 2 - 1), -1, 1);
  return { nx, ny };
}
