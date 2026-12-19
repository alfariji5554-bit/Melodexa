'use client';

import React, { useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { findActiveLyricIndexWithOffset } from '@/lib/metrolist/lyricsEngine';
import type { LyricLine } from '@/lib/metrolist/types';

interface LyricPeekProps {
  lines: LyricLine[];
  currentTime: number;
  offsetMs: number;
  onOpen: () => void;
}

/** One live lyric line under the artwork, so lyrics are in sync the moment a song opens. */
export function LyricPeek({ lines, currentTime, offsetMs, onOpen }: LyricPeekProps) {
  const idx = useMemo(
    () => findActiveLyricIndexWithOffset(lines, currentTime, offsetMs),
    [lines, currentTime, offsetMs]
  );
  const text = idx >= 0 ? lines[idx]?.text?.trim() : '';
  const next = idx + 1 < lines.length ? lines[idx + 1]?.text?.trim() : lines[0]?.text?.trim();

  return (
    <button
      type="button"
      onClick={onOpen}
      data-testid="lyric-peek"
      aria-label="Open lyrics"
      className="mt-4 w-full max-w-[264px] sm:max-w-[360px] min-h-[64px] rounded-2xl px-4 py-3 text-left metro-surface transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
    >
      <span className="flex items-start gap-2">
        <Quote className="w-4 h-4 mt-1 shrink-0 text-[var(--m3-primary)]" strokeWidth={1.5} aria-hidden="true" />
        <span className="relative block min-w-0 flex-1 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[15px] leading-snug font-semibold text-slate-900 dark:text-white line-clamp-2"
            >
              <span className="lyric-marker" style={{ backgroundSize: '100% 62%' }}>
                {text || '...'}
              </span>
            </motion.span>
          </AnimatePresence>
          {next && idx >= 0 && (
            <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400 truncate">{next}</span>
          )}
        </span>
      </span>
    </button>
  );
}
