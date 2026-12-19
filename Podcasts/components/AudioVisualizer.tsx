'use client';

import React, { useEffect, useRef } from 'react';

interface AudioVisualizerProps {
  isPlaying: boolean;
  seed: string;
  bars?: number;
  className?: string;
}

function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

/**
 * Canvas spectrum bars for the playing track. Audio comes from the YouTube
 * IFrame player, which the browser does not let us analyse, so the motion is a
 * procedural spectrum tied to play state and to the track id, not a real FFT.
 */
export function AudioVisualizer({
  isPlaying,
  seed,
  bars = 36,
  className,
}: AudioVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playingRef = useRef(isPlaying);

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const phases = Array.from({ length: bars }, (_, i) => hash(`${seed}:${i}`) * Math.PI * 2);
    const speeds = Array.from({ length: bars }, (_, i) => 0.9 + hash(`${seed}:s${i}`) * 1.6);
    const levels = new Array<number>(bars).fill(0.06);
    let energy = 0;
    let rafId = 0;
    let last = performance.now();
    let t = 0;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      energy += ((playingRef.current ? 1 : 0) - energy) * Math.min(1, dt * 5);

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const color =
        getComputedStyle(document.documentElement).getPropertyValue('--m3-primary').trim() ||
        '#A8C7FA';
      const gap = 3;
      const barW = Math.max(2, (w - gap * (bars - 1)) / bars);
      ctx.fillStyle = color;

      for (let i = 0; i < bars; i++) {
        const pos = i / (bars - 1);
        // Bass-heavy envelope: low bands swing wider than highs.
        const envelope = 0.95 - pos * 0.55;
        const wave =
          0.5 +
          0.5 *
            Math.sin(t * speeds[i] * 2.2 + phases[i]) *
            Math.sin(t * 0.7 + phases[(i + 7) % bars]);
        const target = 0.06 + energy * envelope * (0.18 + 0.82 * Math.abs(wave));
        levels[i] += (target - levels[i]) * Math.min(1, dt * 14);

        const bh = Math.max(3, levels[i] * h);
        const x = i * (barW + gap);
        const y = h - bh;
        ctx.globalAlpha = 0.45 + levels[i] * 0.55;
        ctx.beginPath();
        ctx.roundRect(x, y, barW, bh, Math.min(barW / 2, 3));
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!reduced || energy > 0.02) rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [seed, bars]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="audio-visualizer"
      className={className ?? 'audio-viz'}
    />
  );
}
