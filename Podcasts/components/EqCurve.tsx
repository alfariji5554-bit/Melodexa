'use client';

import React, { useId } from 'react';
import { motion } from 'motion/react';

interface EqCurveProps {
  bands: number[];
  className?: string;
  /** Draw the dB grid and band dots (full size) or just the contour (compact) */
  detailed?: boolean;
}

const W = 300;
const H = 120;
const PAD_X = 14;
const PAD_Y = 14;

function toPoints(bands: number[]): Array<[number, number]> {
  const n = bands.length;
  return bands.map((db, i) => {
    const x = PAD_X + (i / (n - 1)) * (W - PAD_X * 2);
    const y = H / 2 - (db / 12) * (H / 2 - PAD_Y);
    return [x, y];
  });
}

/** Catmull-Rom to cubic bezier, fixed command count so Motion can tween `d` */
function smoothPath(points: Array<[number, number]>): string {
  let d = `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

export function EqCurve({ bands, className, detailed = true }: EqCurveProps) {
  const id = useId().replace(/:/g, '');
  const safe = bands.length === 5 ? bands : [0, 0, 0, 0, 0];
  const points = toPoints(safe);
  const line = smoothPath(points);
  const area = `${line} L ${points[points.length - 1][0].toFixed(1)} ${H} L ${points[0][0].toFixed(1)} ${H} Z`;
  const spring = { type: 'spring' as const, stiffness: 260, damping: 26 };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-label="Equalizer response curve"
      data-testid="eq-curve"
    >
      <defs>
        <linearGradient id={`eqfill-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--m3-primary)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--m3-primary)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {detailed &&
        [-12, -6, 0, 6, 12].map((db) => {
          const y = H / 2 - (db / 12) * (H / 2 - PAD_Y);
          return (
            <line
              key={db}
              x1={PAD_X}
              x2={W - PAD_X}
              y1={y}
              y2={y}
              stroke="currentColor"
              strokeOpacity={db === 0 ? 0.28 : 0.1}
              strokeDasharray={db === 0 ? undefined : '2 5'}
            />
          );
        })}

      <motion.path
        initial={false}
        animate={{ d: area }}
        transition={spring}
        fill={`url(#eqfill-${id})`}
      />
      <motion.path
        initial={false}
        animate={{ d: line }}
        transition={spring}
        fill="none"
        stroke="var(--m3-primary)"
        strokeWidth={2.5}
        strokeLinecap="round"
      />

      {detailed &&
        points.map(([x, y], i) => (
          <motion.circle
            key={i}
            initial={false}
            animate={{ cx: x, cy: y }}
            transition={spring}
            r={4.5}
            fill="var(--m3-surface)"
            stroke="var(--m3-primary)"
            strokeWidth={2}
          />
        ))}
    </svg>
  );
}
