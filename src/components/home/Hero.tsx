import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../ui/Button';

export interface HeroProps {
  onBookPentest: () => void;
  onSeeHowWeWork: () => void;
}

// 8 vertices of the triangular truss polyhedron in normalized 3D space
const POLYHEDRON_VERTICES: [number, number, number][] = [
  [-0.08, -1.02, -0.25], // 0: top apex (small/far)
  [-0.04, -0.44, 0.58],  // 1: upper inner (large/near)
  [-0.48, -0.14, -0.42], // 2: mid-left (small/far)
  [0.44, -0.02, 0.44],   // 3: mid-right (medium/near)
  [-0.46, 0.48, 0.56],   // 4: lower inner-left (large/near)
  [0.54, 0.56, -0.36],   // 5: lower inner-right (small/far)
  [-0.96, 0.90, 0.40],   // 6: bottom-left (large/near)
  [0.94, 0.90, 0.36],    // 7: bottom-right (large/near)
];

// 16 edges matching the triangulated polyhedron mesh
const POLYHEDRON_EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 3],
  [1, 2], [1, 3],
  [2, 3], [2, 4], [2, 6],
  [3, 4], [3, 5], [3, 7],
  [4, 5], [4, 6],
  [5, 6], [5, 7],
  [6, 7],
];

function projectPoint(
  [x, y, z]: [number, number, number],
  angleX: number,
  angleY: number,
  scale: number,
  cx: number,
  cy: number
) {
  // Rotate around Y
  const cosY = Math.cos(angleY);
  const sinY = Math.sin(angleY);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;

  // Rotate around X
  const cosX = Math.cos(angleX);
  const sinX = Math.sin(angleX);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  const perspective = 3.4 / (3.4 - z2 * 0.75);
  return {
    x: cx + x1 * scale * perspective,
    y: cy + y2 * scale * perspective,
    z: z2,
  };
}

export const Hero: React.FC<HeroProps> = ({ onBookPentest, onSeeHowWeWork }) => {
  const [angles, setAngles] = useState({ x: 0.06, y: 0.0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setAngles((prev) => ({
        x: prev.x,
        y: prev.y + dt * 0.32,
      }));
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const cx = 220;
  const cy = 220;
  const scale = 116;
  const projected = POLYHEDRON_VERTICES.map((v) =>
    projectPoint(v, angles.x, angles.y, scale, cx, cy)
  );

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Subtle atmospheric glow behind the right geometric mesh */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 74% 48%, rgba(4, 120, 87, 0.075) 0%, rgba(11, 18, 32, 0.025) 34%, rgba(255, 255, 255, 0) 68%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Headline, Copy, CTAs & Metadata */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-7">
              <span className="h-[1.5px] w-5 bg-[#047857]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#64748B]">
                OFFENSIVE SECURITY · BENGALURU
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[68px] font-semibold tracking-[-0.03em] leading-[1.06]">
              <span className="block text-[#0B1220]">We break in.</span>
              <span className="block text-[#94A3B8]">So they can&apos;t.</span>
            </h1>

            <p className="mt-7 max-w-[490px] text-base sm:text-[17px] leading-[1.7] text-[#475569]">
              Kasaat runs manual penetration testing and complete vulnerability analysis across your
              web applications, APIs, and cloud — written authorization, isolated environments, and
              only verified findings your engineers can close.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Button
                variant="primary"
                size="lg"
                iconRight
                onClick={onBookPentest}
                className="group"
              >
                Book a pentest
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={onSeeHowWeWork}
              >
                See how we work
              </Button>
            </div>

            <div className="mt-14 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.16em] uppercase">
              <span className="text-[#94A3B8]">ASSURANCE</span>
              <span className="text-[#475569]">MANUAL EXPLOITATION</span>
              <span className="text-[#475569]">AGENT-ASSISTED DISCOVERY</span>
              <span className="text-[#475569]">FREE RETEST</span>
              <span className="text-[#475569]">MUTUAL NDA</span>
            </div>
          </div>

          {/* Right Column: Geometric Wireframe Mesh + Brand Wordmark */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center" aria-hidden="true">
              <svg
                viewBox="0 0 440 440"
                className="w-full h-full overflow-visible"
              >
                {/* Thin outer orbital ring */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={186}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />

                {/* Primary polyhedron edges */}
                {POLYHEDRON_EDGES.map(([a, b], idx) => {
                  const p1 = projected[a];
                  const p2 = projected[b];
                  const avgZ = (p1.z + p2.z) / 2;
                  const opacity = Math.max(0.35, Math.min(0.92, 0.65 + avgZ * 0.35));
                  return (
                    <line
                      key={`edge-${idx}`}
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke="#1E293B"
                      strokeWidth={avgZ > 0.1 ? '1.5' : '1.15'}
                      strokeOpacity={opacity}
                    />
                  );
                })}

                {/* Polyhedron vertex nodes */}
                {projected.map((p, idx) => {
                  const r = Math.max(3.2, Math.min(7.8, 4.8 + p.z * 3.8));
                  const isEmerald = idx === 1;
                  return (
                    <circle
                      key={`v-${idx}`}
                      cx={p.x}
                      cy={p.y}
                      r={r}
                      fill={isEmerald ? '#047857' : '#0B1220'}
                    />
                  );
                })}
              </svg>
            </div>

            <div className="mt-1 text-center font-display text-5xl sm:text-6xl font-bold leading-none tracking-[-0.035em] text-[#0B1220]">
              KASAAT<span className="text-emerald-600">.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
