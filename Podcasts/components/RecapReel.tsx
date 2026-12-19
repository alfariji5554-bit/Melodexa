'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import NumberFlow from '@number-flow/react';
import confetti from 'canvas-confetti';
import { gsap } from 'gsap';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { ArtworkImage } from './ArtworkImage';
import type { ListeningStats } from '@/lib/metrolist/statsEngine';
import type { StreakSummary } from '@/lib/metrolist/streak';
import { cn } from '@/lib/utils';

export interface RecapSlide {
  id: string;
  kicker: string;
  headline: string;
  body: string;
  /** Solid ink color behind the slide */
  tone: string;
  artwork: string;
  stat?: { value: number; unit: string };
}

const SLIDE_MS = 6500;

export function buildRecapSlides(
  stats: ListeningStats,
  streak: StreakSummary
): RecapSlide[] {
  const topArtist = stats.topArtists[0] ?? null;
  const topSong = stats.topSongs[0] ?? null;
  return [
    {
      id: 'time',
      kicker: 'Listening time',
      headline: 'minutes of music',
      body: `Across ${stats.totalPlays} plays and ${stats.uniqueTracks} tracks. Your peak hour is ${stats.peakHourLabel}.`,
      tone: '#1F2A44',
      artwork: topSong?.track.thumbnail ?? '',
      stat: { value: stats.totalMinutes, unit: 'min' },
    },
    {
      id: 'artist',
      kicker: 'Most played artist',
      headline: topArtist ? topArtist.name : 'Still exploring',
      body: topArtist
        ? `${topArtist.playCount} plays, ${topArtist.minutes} min, ${topArtist.sharePct}% of your rotation.`
        : 'Play a few tracks to find your top artist.',
      tone: '#3F1D2B',
      artwork: topArtist?.thumbnail ?? '',
    },
    {
      id: 'song',
      kicker: 'On repeat',
      headline: topSong ? topSong.track.title : 'No anthem yet',
      body: topSong
        ? `${topSong.track.artist}, replayed ${topSong.playCount} times for ${topSong.minutes} min.`
        : 'Play your favorite songs to crown an anthem.',
      tone: '#14352F',
      artwork: topSong?.track.thumbnail ?? '',
    },
    {
      id: 'persona',
      kicker: 'Sound identity',
      headline: stats.listeningPersona.title,
      body: stats.listeningPersona.description,
      tone: '#2D2146',
      artwork: topSong?.track.thumbnail ?? '',
    },
    {
      id: 'streak',
      kicker: 'Listening streak',
      headline: streak.current === 1 ? 'day in a row' : 'days in a row',
      body:
        streak.totalDays > 0
          ? `Best run ${streak.best} days, ${streak.totalDays} days listened in total.`
          : 'Play a song today to start your streak.',
      tone: '#41280F',
      artwork: '',
      stat: { value: streak.current, unit: 'days' },
    },
  ];
}

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.12em]">
          <span className="recap-word inline-block will-change-transform">
            {w}
            {'\u00A0'}
          </span>
        </span>
      ))}
    </>
  );
}

export function RecapReel({
  open,
  onClose,
  slides,
}: {
  open: boolean;
  onClose: () => void;
  slides: RecapSlide[];
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [shownStat, setShownStat] = useState(0);
  const barRefs = useRef<Array<HTMLDivElement | null>>([]);
  const textRef = useRef<HTMLDivElement | null>(null);
  const elapsedRef = useRef(0);
  const slide = slides[index];

  const go = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, next));
      setDirection(clamped >= index ? 1 : -1);
      elapsedRef.current = 0;
      setIndex(clamped);
    },
    [index, slides.length]
  );

  // Reset when the reel opens
  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIndex(0);
      setDirection(1);
      setPaused(false);
      elapsedRef.current = 0;
    }
  }, [open]);

  // Autoplay with a story progress bar driven straight on the DOM node
  useEffect(() => {
    if (!open) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (!paused) elapsedRef.current += dt;
      const pct = Math.min(1, elapsedRef.current / SLIDE_MS);
      barRefs.current.forEach((el, i) => {
        if (!el) return;
        el.style.transform = `scaleX(${i < index ? 1 : i === index ? pct : 0})`;
      });
      if (pct >= 1 && index < slides.length - 1) {
        setDirection(1);
        elapsedRef.current = 0;
        setIndex((i) => i + 1);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open, paused, index, slides.length]);

  // Headline word reveal + stat count-up on every slide
  useEffect(() => {
    if (!open || !textRef.current) return;
    const words = textRef.current.querySelectorAll('.recap-word');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.7, ease: 'power4.out', stagger: 0.05, delay: 0.12 }
      );
      gsap.fromTo(
        textRef.current!.querySelectorAll('.recap-fade'),
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08, delay: 0.3 }
      );
    }, textRef);
    setShownStat(0);
    const t = window.setTimeout(() => setShownStat(slide.stat?.value ?? 0), 260);
    return () => {
      ctx.revert();
      window.clearTimeout(t);
    };
  }, [open, index, slide.stat?.value]);

  // Little celebration on a real streak
  useEffect(() => {
    if (!open || slide.id !== 'streak' || (slide.stat?.value ?? 0) < 3) return;
    const t = window.setTimeout(() => {
      confetti({
        particleCount: 60,
        spread: 70,
        startVelocity: 32,
        origin: { y: 0.7 },
        colors: ['#F5C26B', '#FFFFFF', '#E58E5C'],
        disableForReducedMotion: true,
      });
    }, 500);
    return () => window.clearTimeout(t);
  }, [open, slide.id, slide.stat?.value]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(index + 1);
      if (e.key === 'ArrowLeft') go(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, index, go, onClose]);

  const artSrc = useMemo(() => slide.artwork, [slide.artwork]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="recap-story-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label="Melodexa listening recap"
          data-testid="recap-story-modal"
          data-lenis-prevent
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.94, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 16, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative w-full max-w-sm aspect-[9/16] max-h-[86vh] rounded-[32px] overflow-hidden text-white shadow-2xl ring-1 ring-white/15"
            style={{ backgroundColor: slide.tone, transition: 'background-color 600ms ease' }}
            onPointerDown={() => setPaused(true)}
            onPointerUp={() => setPaused(false)}
            onPointerLeave={() => setPaused(false)}
          >
            {/* Artwork wash behind the slide */}
            <AnimatePresence mode="popLayout" initial={false}>
              {artSrc && (
                <motion.div
                  key={`bg-${slide.id}`}
                  initial={{ opacity: 0, scale: 1.12 }}
                  animate={{ opacity: 0.34, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 pointer-events-none"
                >
                  <ArtworkImage
                    src={artSrc}
                    alt=""
                    className="w-full h-full blur-2xl scale-125"
                    rounded=""
                    sizeHint="lg"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tap zones */}
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => go(index - 1)}
              className="absolute inset-y-24 left-0 w-1/3 z-10"
            />
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => (index === slides.length - 1 ? onClose() : go(index + 1))}
              className="absolute inset-y-24 right-0 w-1/3 z-10"
            />

            <div className="relative z-20 h-full p-6 flex flex-col pointer-events-none">
              <div className="flex gap-1.5">
                {slides.map((s, i) => (
                  <div key={s.id} className="h-1 flex-1 rounded-full bg-white/25 overflow-hidden">
                    <div
                      ref={(el) => {
                        barRefs.current[i] = el;
                      }}
                      className="h-full w-full origin-left rounded-full bg-white"
                      style={{ transform: `scaleX(${i < index ? 1 : 0})` }}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between pointer-events-auto">
                <span className="text-xs font-medium text-white/70">
                  Melodexa recap, {index + 1} of {slides.length}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? 'Resume recap' : 'Pause recap'}
                    className="w-10 h-10 rounded-full bg-black/25 hover:bg-black/40 flex items-center justify-center transition-colors"
                  >
                    {paused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4 fill-current" />}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close recap"
                    className="w-10 h-10 rounded-full bg-black/25 hover:bg-black/40 flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={slide.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 36, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: direction * -36, filter: 'blur(10px)' }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 flex flex-col items-center justify-center text-center gap-5"
                >
                  {artSrc && !slide.stat && (
                    <div className="w-40 h-40 rounded-[28px] overflow-hidden shadow-2xl ring-1 ring-white/20 recap-fade">
                      <ArtworkImage src={artSrc} alt={slide.headline} className="w-full h-full" rounded="" sizeHint="lg" />
                    </div>
                  )}

                  <div ref={textRef} className="space-y-3 px-1">
                    <p className="text-sm font-medium text-white/70 recap-fade">{slide.kicker}</p>
                    {slide.stat && (
                      <div className="text-[64px] leading-none font-semibold tabular-nums recap-fade">
                        <NumberFlow value={shownStat} transformTiming={{ duration: 1100, easing: 'cubic-bezier(0.22,1,0.36,1)' }} />
                      </div>
                    )}
                    <h3 className="text-3xl font-semibold leading-tight text-balance">
                      <Words text={slide.headline} />
                    </h3>
                    <p className="text-sm text-white/80 leading-relaxed recap-fade">{slide.body}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between gap-3 pointer-events-auto">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => go(index - 1)}
                  aria-label="Previous recap slide"
                  className="h-11 px-4 rounded-full bg-white/15 hover:bg-white/25 disabled:opacity-30 text-xs font-semibold inline-flex items-center gap-1 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>
                {index < slides.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => go(index + 1)}
                    aria-label="Next recap slide"
                    className="h-11 px-5 rounded-full bg-white text-slate-950 text-xs font-semibold inline-flex items-center gap-1 hover:brightness-95 transition-[filter,transform] active:scale-95"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="h-11 px-5 rounded-full bg-white text-slate-950 text-xs font-semibold hover:brightness-95 transition-[filter,transform] active:scale-95"
                  >
                    Done
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
