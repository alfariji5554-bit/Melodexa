'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import {
  ChevronRight,
  Compass,
  ExternalLink,
  Moon,
  Play,
  Settings,
  Sliders,
  Sun,
  Trophy,
} from 'lucide-react';
import { EqCurve } from './EqCurve';
import { EqualizerSheet } from './AudioToolsModals';
import { useMusic } from './MusicProvider';
import { RecapReel, buildRecapSlides } from './RecapReel';
import { StreakCard } from './StreakCard';
import { COMMUNITY_LINKS } from './community';
import { METROLIST_ACCENT_PALETTES } from '@/lib/metrolist/theme';
import { EQUALIZER_PRESETS, computeListeningStats } from '@/lib/metrolist/statsEngine';
import { computeStreak } from '@/lib/metrolist/streak';
import type { AccentPreset, UiStyle } from '@/lib/metrolist/types';
import { cn } from '@/lib/utils';

const UI_STYLES: Array<{ id: UiStyle; label: string; note: string }> = [
  { id: 'paper', label: 'Paper', note: 'Warm editorial surfaces' },
  { id: 'neobrutalism', label: 'Neobrutalism', note: 'Ink outlines, offset shadows' },
];

function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={cn(
        'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors duration-200',
        checked
          ? 'bg-[var(--m3-primary)] border-[var(--m3-primary)]'
          : 'bg-black/10 dark:bg-white/10 border-black/15 dark:border-white/20'
      )}
    >
      <span
        className={cn(
          'inline-block rounded-full transition-[transform,background-color] duration-200 shadow-sm',
          checked
            ? 'h-5 w-5 translate-x-[23px] bg-[var(--m3-on-primary)]'
            : 'h-4 w-4 translate-x-[5px] bg-slate-500 dark:bg-slate-300'
        )}
      />
    </button>
  );
}

function Row({
  title,
  note,
  children,
  onClick,
}: {
  title: string;
  note?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}) {
  const body = (
    <>
      <div className="min-w-0 flex-1 text-left">
        <p className="text-[14.5px] font-medium">{title}</p>
        {note && <p className="text-[12.5px] opacity-60 mt-0.5">{note}</p>}
      </div>
      {children}
    </>
  );
  const cls = 'w-full flex items-center justify-between gap-3 px-4 py-3.5';
  return onClick ? (
    <button
      type="button"
      onClick={onClick}
      className={cn(cls, 'hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition-colors')}
    >
      {body}
    </button>
  ) : (
    <div className={cls}>{body}</div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="px-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{children}</h2>;
}

export function YouView() {
  const {
    settings,
    updateSettings,
    setActiveTab,
    history,
    listenDays,
    likedTracks,
    playlists,
  } = useMusic();
  const [eqOpen, setEqOpen] = useState(false);
  const [recapOpen, setRecapOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const stats = useMemo(
    () =>
      computeListeningStats({
        history,
        likedCount: likedTracks.length,
        playlistsCount: playlists.length,
        period: 'all',
      }),
    [history, likedTracks.length, playlists.length]
  );
  const streak = useMemo(() => computeStreak(listenDays), [listenDays]);
  const slides = useMemo(() => buildRecapSlides(stats, streak), [stats, streak]);

  const bands =
    Array.isArray(settings.equalizerBands) && settings.equalizerBands.length === 5
      ? settings.equalizerBands
      : [0, 0, 0, 0, 0];
  const eqLabel =
    settings.equalizerPreset && settings.equalizerPreset !== 'CUSTOM'
      ? EQUALIZER_PRESETS[settings.equalizerPreset].label
      : 'Custom';

  // One staggered entrance for the sections
  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-reveal]', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.07,
        delay: 0.05,
        clearProps: 'opacity,transform',
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} data-testid="you-view" className="space-y-8 pt-10 lg:pt-0 max-w-3xl mx-auto">
      <header data-reveal className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[var(--m3-primary-text,var(--m3-primary))]">Melodexa</p>
          <h1 className="text-4xl font-semibold tracking-tight mt-1">You</h1>
        </div>
        <button
          type="button"
          onClick={() => setActiveTab('settings')}
          aria-label="Open settings"
          data-testid="open-full-settings"
          className="h-11 px-4 rounded-full metro-surface inline-flex items-center gap-2 text-sm font-medium transition-transform active:scale-95"
        >
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </button>
      </header>

      <div data-reveal>
        <StreakCard />
      </div>

      <div data-reveal className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => setRecapOpen(true)}
          data-testid="you-recap-card"
          className="metro-surface rounded-[24px] p-5 text-left flex flex-col justify-between min-h-[176px] transition-transform active:scale-[0.99]"
        >
          <div className="flex items-center justify-between">
            <span className="w-10 h-10 rounded-full bg-[var(--m3-primary-soft)] text-[var(--m3-primary)] flex items-center justify-center">
              <Trophy className="w-[18px] h-[18px]" />
            </span>
            <span className="w-9 h-9 rounded-full bg-[var(--m3-primary)] text-[var(--m3-on-primary)] flex items-center justify-center">
              <Play className="w-4 h-4 fill-current ml-0.5" />
            </span>
          </div>
          <div>
            <p className="text-lg font-semibold">Recap</p>
            <p className="text-[13px] opacity-65 mt-1 leading-snug">
              {stats.totalMinutes} minutes across {stats.totalPlays} plays, as a story
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setEqOpen(true)}
          data-testid="you-equalizer-card"
          className="metro-surface rounded-[24px] p-5 text-left flex flex-col justify-between min-h-[176px] transition-transform active:scale-[0.99]"
        >
          <div className="flex items-center justify-between">
            <span className="w-10 h-10 rounded-full bg-[var(--m3-primary-soft)] text-[var(--m3-primary)] flex items-center justify-center">
              <Sliders className="w-[18px] h-[18px]" />
            </span>
            <span className="text-xs font-medium opacity-65">{eqLabel}</span>
          </div>
          <div className="text-slate-500 dark:text-slate-400">
            <EqCurve bands={bands} detailed={false} className="w-full h-14" />
          </div>
          <p className="text-lg font-semibold -mt-1">Equalizer</p>
        </button>
      </div>

      <section data-reveal className="space-y-2.5">
        <SectionTitle>Quick settings</SectionTitle>
        <div className="rounded-[24px] metro-surface overflow-hidden divide-y divide-black/[0.06] dark:divide-white/[0.06]">
          <Row title="Theme" note={settings.theme === 'dark' ? 'Dark' : 'Light'}>
            <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-black/[0.05] dark:bg-white/[0.06] w-36">
              {(['light', 'dark'] as const).map((mode) => {
                const Icon = mode === 'light' ? Sun : Moon;
                const active = settings.theme === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => updateSettings({ theme: mode })}
                    aria-pressed={active}
                    className={cn(
                      'h-8 rounded-full text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors',
                      active
                        ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                        : 'opacity-70 hover:opacity-100'
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {mode === 'light' ? 'Light' : 'Dark'}
                  </button>
                );
              })}
            </div>
          </Row>

          <div className="px-4 py-3.5 space-y-3">
            <div>
              <p className="text-[14.5px] font-medium">Accent color</p>
              <p className="text-[12.5px] opacity-60 mt-0.5">
                {METROLIST_ACCENT_PALETTES[settings.accentPreset]?.label}
              </p>
            </div>
            <div className="flex gap-2.5 overflow-x-auto no-scrollbar -mx-1 px-1 py-1" data-lenis-prevent>
              {(Object.keys(METROLIST_ACCENT_PALETTES) as AccentPreset[]).map((key) => {
                const selected = settings.accentPreset === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => updateSettings({ accentPreset: key, dynamicColor: false })}
                    aria-label={METROLIST_ACCENT_PALETTES[key].label}
                    aria-pressed={selected}
                    className={cn(
                      'w-9 h-9 rounded-full shrink-0 transition-transform duration-200 active:scale-90',
                      selected && 'ring-2 ring-offset-2 ring-offset-[var(--m3-surface)] ring-[var(--m3-primary)] scale-105'
                    )}
                    style={{ backgroundColor: METROLIST_ACCENT_PALETTES[key].swatch }}
                  />
                );
              })}
            </div>
          </div>

          <div className="px-4 py-3.5 space-y-3">
            <p className="text-[14.5px] font-medium">Interface style</p>
            <div className="grid grid-cols-2 gap-2">
              {UI_STYLES.map((opt) => {
                const active = (settings.uiStyle || 'paper') === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateSettings({ uiStyle: opt.id })}
                    aria-pressed={active}
                    data-testid={`you-ui-style-${opt.id}`}
                    className={cn(
                      'rounded-2xl px-3.5 py-3 text-left border transition-colors duration-200',
                      active
                        ? 'border-[var(--m3-primary)] bg-[var(--m3-primary-soft)]'
                        : 'border-black/10 dark:border-white/10 hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                    )}
                  >
                    <p className="text-[13px] font-semibold">{opt.label}</p>
                    <p className="text-[11.5px] opacity-60 mt-0.5 leading-snug">{opt.note}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <Row title="Navigation bar" note={settings.dockStyle === 'liquid-glass' ? 'Liquid Glass' : 'Floating pill'}>
            <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-black/[0.05] dark:bg-white/[0.06] w-44">
              {(['liquid-glass', 'default'] as const).map((d) => {
                const active = settings.dockStyle === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => updateSettings({ dockStyle: d })}
                    aria-pressed={active}
                    className={cn(
                      'h-8 rounded-full text-[12.5px] font-medium transition-colors',
                      active ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]' : 'opacity-70 hover:opacity-100'
                    )}
                  >
                    {d === 'liquid-glass' ? 'Glass' : 'Pill'}
                  </button>
                );
              })}
            </div>
          </Row>

          <Row title="Smooth scrolling" note="Inertial scroll">
            <Switch
              label="Smooth scrolling"
              checked={settings.smoothScroll}
              onChange={() => updateSettings({ smoothScroll: !settings.smoothScroll })}
            />
          </Row>

          <Row title="Audio visualizer" note="Spectrum under the artwork">
            <Switch
              label="Audio visualizer"
              checked={settings.audioVisualizer}
              onChange={() => updateSettings({ audioVisualizer: !settings.audioVisualizer })}
            />
          </Row>
        </div>
      </section>

      <section data-reveal className="space-y-2.5">
        <SectionTitle>More</SectionTitle>
        <div className="rounded-[24px] metro-surface overflow-hidden divide-y divide-black/[0.06] dark:divide-white/[0.06]">
          <Row title="Explore charts" note="Top songs, artists and trending" onClick={() => setActiveTab('charts')}>
            <Compass className="w-[18px] h-[18px] opacity-60" />
          </Row>
          <Row title="All settings" note="Player, lyrics, playback, data and more" onClick={() => setActiveTab('settings')}>
            <ChevronRight className="w-[18px] h-[18px] opacity-60" />
          </Row>
        </div>
      </section>

      <section data-reveal className="space-y-2.5" data-testid="about-melodexa">
        <SectionTitle>About Melodexa</SectionTitle>
        <div className="rounded-[24px] metro-surface overflow-hidden">
          <div className="p-5 space-y-3">
            <p className="text-2xl font-semibold tracking-tight">Melodexa</p>
            <p className="text-[14px] leading-relaxed opacity-75">
              A music client for YouTube Music with synced lyrics, a spatial now playing screen, a recommendation and
              queue engine, and a Dynamic Island for background play.
            </p>
            <ul className="text-[13px] opacity-65 space-y-1">
              <li>Songs and playlists through ytmusic-api</li>
              <li>Time-synced lyrics from LRCLIB</li>
              <li>Your library stays on this device</li>
            </ul>
          </div>
          <div className="border-t border-black/[0.06] dark:border-white/[0.06] divide-y divide-black/[0.06] dark:divide-white/[0.06]">
            {COMMUNITY_LINKS.filter((l) => l.href).map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 px-5 py-3.5 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition-colors"
                >
                  <Icon className="w-[18px] h-[18px] text-[var(--m3-primary)]" />
                  <span className="flex-1 min-w-0">
                    <span className="block text-[14px] font-medium">{link.label}</span>
                    <span className="block text-[12.5px] opacity-60">{link.handle}</span>
                  </span>
                  <ExternalLink className="w-4 h-4 opacity-50" />
                </a>
              );
            })}
          </div>
          <p className="px-5 py-3 text-[12px] opacity-60 border-t border-black/[0.06] dark:border-white/[0.06]">
            Powered by Melodexa
          </p>
        </div>
      </section>

      <EqualizerSheet open={eqOpen} onClose={() => setEqOpen(false)} />
      <RecapReel open={recapOpen} onClose={() => setRecapOpen(false)} slides={slides} />
    </div>
  );
}
