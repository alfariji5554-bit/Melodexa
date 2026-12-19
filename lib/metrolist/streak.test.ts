import test from 'node:test';
import assert from 'node:assert/strict';
import { computeStreak, dayKey, recordListenDay } from './streak';

const NOON = new Date(2026, 11, 19, 12, 0, 0).getTime();
const day = (offset: number) => dayKey(NOON - offset * 86400000);

test('counts consecutive days ending today', () => {
  const s = computeStreak([day(2), day(1), day(0)], NOON);
  assert.equal(s.current, 3);
  assert.equal(s.listenedToday, true);
  assert.equal(s.atRisk, false);
});

test('streak stays alive through yesterday but flags risk', () => {
  const s = computeStreak([day(3), day(2), day(1)], NOON);
  assert.equal(s.current, 3);
  assert.equal(s.atRisk, true);
});

test('a gap resets the current streak but keeps the best', () => {
  const s = computeStreak([day(9), day(8), day(7), day(6), day(1)], NOON);
  assert.equal(s.current, 1);
  assert.equal(s.best, 4);
});

test('empty history yields zero and a first milestone', () => {
  const s = computeStreak([], NOON);
  assert.equal(s.current, 0);
  assert.equal(s.nextMilestone, 3);
  assert.equal(s.last7.length, 7);
  assert.equal(s.last7[6].isToday, true);
});

test('recordListenDay is idempotent for the same day', () => {
  const once = recordListenDay([], NOON);
  assert.deepEqual(recordListenDay(once, NOON), once);
});
