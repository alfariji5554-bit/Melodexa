/**
 * Listening streak engine. A "listening day" is any local calendar day on which
 * at least one track started. Days are stored as `YYYY-MM-DD` strings.
 */

export interface StreakDay {
  key: string;
  /** Single-letter weekday, Monday first in the week strip */
  label: string;
  listened: boolean;
  isToday: boolean;
}

export interface StreakSummary {
  current: number;
  best: number;
  totalDays: number;
  listenedToday: boolean;
  /** Streak is alive but today has no listen yet */
  atRisk: boolean;
  last7: StreakDay[];
  /** Next milestone the streak is heading for */
  nextMilestone: number;
}

export const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100, 200, 365];

const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function dayKey(ms: number): string {
  const d = new Date(ms);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function keyToIndex(key: string): number {
  const [y, m, d] = key.split('-').map(Number);
  // Use UTC midnight so day arithmetic is immune to DST shifts
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
}

function indexToKey(index: number): string {
  const d = new Date(index * 86400000);
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${d.getUTCFullYear()}-${m}-${day}`;
}

export function recordListenDay(days: string[], nowMs = Date.now()): string[] {
  const today = dayKey(nowMs);
  if (days.includes(today)) return days;
  return [...days, today].sort();
}

export function computeStreak(days: string[], nowMs = Date.now()): StreakSummary {
  const unique = Array.from(new Set(days)).sort();
  const set = new Set(unique);
  const today = dayKey(nowMs);
  const todayIdx = keyToIndex(today);
  const listenedToday = set.has(today);

  // Current streak: walk back from today (or yesterday when today is still empty)
  let cursor = listenedToday ? todayIdx : todayIdx - 1;
  let current = 0;
  while (set.has(indexToKey(cursor))) {
    current += 1;
    cursor -= 1;
  }

  // Best streak across all stored days
  let best = 0;
  let run = 0;
  let prev: number | null = null;
  for (const key of unique) {
    const idx = keyToIndex(key);
    run = prev !== null && idx === prev + 1 ? run + 1 : 1;
    if (run > best) best = run;
    prev = idx;
  }

  const last7: StreakDay[] = [];
  for (let i = 6; i >= 0; i--) {
    const idx = todayIdx - i;
    const key = indexToKey(idx);
    const weekday = new Date(idx * 86400000).getUTCDay();
    last7.push({
      key,
      label: WEEKDAY_LABELS[weekday],
      listened: set.has(key),
      isToday: i === 0,
    });
  }

  const nextMilestone =
    STREAK_MILESTONES.find((m) => m > current) ??
    STREAK_MILESTONES[STREAK_MILESTONES.length - 1];

  return {
    current,
    best: Math.max(best, current),
    totalDays: unique.length,
    listenedToday,
    atRisk: current > 0 && !listenedToday,
    last7,
    nextMilestone,
  };
}
