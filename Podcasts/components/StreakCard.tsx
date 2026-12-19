'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { motion } from 'motion/react';
import NumberFlow from '@number-flow/react';
import confetti from 'canvas-confetti';
import { gsap } from 'gsap';
import { Flame } from 'lucide-react';
import { useMusic } from './MusicProvider';
import { STREAK_MILESTONES, computeStreak } from '@/lib/metrolist/streak';
import { cn } from '@/lib/utils';

const CELEBRATED_KEY = 'melodexa_streak_celebrated_v1';

export function StreakCard() {
  const { listenDays } = useMusic();
  const streak = useMemo(() => computeStreak(listenDays), [listenDays]);
  const [shown, setShown] = React.useState(0);
  const stripRef = useRef<HTMLDivElement | null>(null);

  // Count up from zero once the card is on screen
  useEffect(() => {
    const t = window.setTimeout(() => setShown(streak.current), 280);
    return () => window.clearTimeout(t);
  }, [streak.current]);

  // Week strip: dots pop in one after another
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-day]'),
        { scale: 0.4, opacity: 0, y: 8 },
        { scale: 1, opacity: 1, y: 0, duration: 0.55, ease: 'back.out(1.6)', stagger: 0.06, delay: 0.15 }
      );
    }, el);
    return () => ctx.revert();
  }, [streak.last7.map((d) => (d.listened ? 1 : 0)).join('')]);

  // One confetti burst per milestone, never repeated
  useEffect(() => {
    if (!STREAK_MILESTONES.includes(streak.current) || !streak.listenedToday) return;
    try {
      if (window.localStorage.getItem(CELEBRATED_KEY) === String(streak.current)) return;
      window.localStorage.setItem(CELEBRATED_KEY, String(streak.current));
    } catch {
      return;
    }
    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.35 },
      colors: ['#F5C26B', '#E58E5C', '#FFFFFF'],
      disableForReducedMotion: true,
    });
  }, [streak.current, streak.listenedToday]);

  const prev = [0, ...STREAK_MILESTONES].filter((m) => m <= streak.current).pop() ?? 0;
  const span = Math.max(1, streak.nextMilestone - prev);
  const progress = Math.min(1, Math.max(0, (streak.current - prev) / span));

  return (
    <section
      data-testid="streak-card"
      aria-label="Listening streak"
      className="metro-surface rounded-[24px] p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <motion.span
            initial={{ scale: 0.6, rotate: -12, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.05 }}
            className={cn(
              'w-14 h-14 rounded-2xl flex items-center justify-center shrink-0',
              streak.current > 0
                ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                : 'bg-black/[0.06] dark:bg-white/[0.08] text-slate-500 dark:text-slate-400'
            )}
          >
            <Flame className="w-7 h-7" />
          </motion.span>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl leading-none font-semibold tabular-nums">
                <NumberFlow value={shown} transformTiming={{ duration: 900, easing: 'cubic-bezier(0.22,1,0.36,1)' }} />
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {streak.current === 1 ? 'day streak' : 'day streak'}
              </span>
            </div>
            <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1.5">
              {streak.current === 0
                ? 'Play a song to start your streak'
                : streak.atRisk
                  ? 'Play a song today to keep it going'
                  : 'Listened today'}
            </p>
          </div>
        </div>

        <dl className="text-right text-xs text-slate-500 dark:text-slate-400 space-y-1 shrink-0">
          <div>
            <dt className="inline">Best </dt>
            <dd className="inline font-semibold text-slate-800 dark:text-slate-100 tabular-nums">{streak.best}</dd>
          </div>
          <div>
            <dt className="inline">Total </dt>
            <dd className="inline font-semibold text-slate-800 dark:text-slate-100 tabular-nums">{streak.totalDays}</dd>
          </div>
        </dl>
      </div>

      <div ref={stripRef} className="mt-6 grid grid-cols-7 gap-2">
        {streak.last7.map((d) => (
          <div key={d.key} data-day className="flex flex-col items-center gap-1.5">
            <span
              className={cn(
                'w-full aspect-square max-w-[40px] rounded-full flex items-center justify-center text-xs font-medium',
                d.listened
                  ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                  : 'bg-black/[0.05] dark:bg-white/[0.07] text-slate-400',
                d.isToday && 'ring-2 ring-[var(--m3-primary)] ring-offset-2 ring-offset-[var(--m3-surface)]'
              )}
            >
              {d.listened ? <Flame className="w-4 h-4" /> : null}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">{d.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
          <span>Next milestone</span>
          <span className="tabular-nums">
            {streak.current} / {streak.nextMilestone} days
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-black/[0.07] dark:bg-white/[0.1] overflow-hidden">
          <motion.div
            className="h-full w-full origin-left rounded-full bg-[var(--m3-primary)]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress }}
            transition={{ type: 'spring', stiffness: 120, damping: 22, delay: 0.3 }}
          />
        </div>
      </div>
    </section>
  );
}
