import { MouseEvent, ReactNode, useRef, useState } from 'react';
import {
  computeElementNormalizedCenter,
  computeTiltTransform,
  emitSpatialHover,
  SpatialHoverMood,
} from '../utils/spatial3d';

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  maxDeg?: number;
  mood?: SpatialHoverMood;
  glareTone?: 'gold' | 'royal' | 'soft';
  scaleOnHover?: number;
}

export function Tilt3D({
  children,
  className = '',
  maxDeg = 7,
  mood = 'gold',
  glareTone = 'gold',
  scaleOnHover = 1.015,
}: Tilt3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({
    active: false,
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    const next = computeTiltTransform(relX, relY, maxDeg, true);

    setTilt({
      active: true,
      rotateX: next.rotateX,
      rotateY: next.rotateY,
      glareX: next.glareX,
      glareY: next.glareY,
    });
  };

  const handleMouseEnter = (e: MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const { nx, ny } = computeElementNormalizedCenter(
      rect,
      window.innerWidth,
      window.innerHeight
    );
    emitSpatialHover({ active: true, nx, ny, mood });
    handleMouseMove(e);
  };

  const handleMouseLeave = () => {
    setTilt({
      active: false,
      rotateX: 0,
      rotateY: 0,
      glareX: 50,
      glareY: 50,
    });
    emitSpatialHover({ active: false, nx: 0, ny: 0, mood });
  };

  const glareRgba =
    glareTone === 'royal'
      ? 'rgba(59, 130, 246, 0.22)'
      : glareTone === 'soft'
      ? 'rgba(255, 255, 255, 0.34)'
      : 'rgba(250, 204, 21, 0.24)';

  return (
    <div
      ref={containerRef}
      data-tilt-3d="true"
      data-tilted={tilt.active ? 'true' : 'false'}
      data-spatial-mood={mood}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative will-change-transform ${className}`}
      style={{
        transform: tilt.active
          ? `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${scaleOnHover}, ${scaleOnHover}, ${scaleOnHover})`
          : 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transformStyle: 'preserve-3d',
        transition: tilt.active
          ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {children}
      {/* Dynamic specular light reflection tracking cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, ${glareRgba} 0%, rgba(255,255,255,0) 62%)`,
        }}
      />
    </div>
  );
}
