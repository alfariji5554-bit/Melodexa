import { createInitialSeedState, DEFAULT_SETTINGS } from './seed';
import type { PlayEvent, PlayerSettings, Track, UserPlaylist } from './types';

const KEYS = {
  HISTORY: 'melodexa_play_history_v1',
  LIKED: 'melodexa_liked_tracks_v1',
  PLAYLISTS: 'melodexa_user_playlists_v1',
  SETTINGS: 'melodexa_settings_v1',
  SEARCH_HISTORY: 'melodexa_search_history_v1',
  SAVED_COLLECTION: 'melodexa_saved_collection_v1',
  LISTEN_DAYS: 'melodexa_listen_days_v1',
};

const UI_V2_FLAG = 'melodexa_ui_v2_applied';

const LEGACY_KEY_PREFIX = 'sonora_';

/**
 * One-time carry-over of data saved under the previous app name so
 * existing playlists, likes, history and settings survive the rename.
 */
function migrateLegacyKeys() {
  if (typeof window === 'undefined') return;
  try {
    Object.values(KEYS).forEach((next) => {
      const legacy = next.replace('melodexa_', LEGACY_KEY_PREFIX);
      if (window.localStorage.getItem(next) !== null) return;
      const old = window.localStorage.getItem(legacy);
      if (old !== null) window.localStorage.setItem(next, old);
    });
  } catch {
    // storage unavailable
  }
}

export interface SavedCollectionItem {
  kind: 'album' | 'playlist' | 'artist';
  id: string;
  title: string;
  subtitle: string;
  thumbnail: string;
  savedAt: number;
}

export interface PersistedLibraryState {
  history: PlayEvent[];
  likedTracks: Track[];
  playlists: UserPlaylist[];
  settings: PlayerSettings;
  searchHistory: string[];
  savedCollection: SavedCollectionItem[];
}

/**
 * v2 interface defaults: Liquid Glass dock and Paper style replace the old
 * Material style. Applied once per browser so later choices are respected.
 */
function migrateUiV2(settings: PlayerSettings): PlayerSettings {
  const legacyStyle = (settings.uiStyle as string) === 'material';
  let applied = false;
  try {
    applied = window.localStorage.getItem(UI_V2_FLAG) === '1';
    if (!applied) window.localStorage.setItem(UI_V2_FLAG, '1');
  } catch {
    // storage unavailable
  }
  const next = { ...settings };
  if (legacyStyle) next.uiStyle = 'paper';
  if (!applied) next.dockStyle = 'liquid-glass';
  return next;
}

export function loadListenDays(): string[] {
  if (typeof window === 'undefined') return [];
  const raw = safeParse<unknown>(window.localStorage.getItem(KEYS.LISTEN_DAYS), []);
  return Array.isArray(raw) ? raw.filter((d): d is string => typeof d === 'string') : [];
}

export function saveListenDays(days: string[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEYS.LISTEN_DAYS, JSON.stringify(days.slice(-800)));
  } catch {
    // ignore quota errors
  }
}

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadLibraryState(): PersistedLibraryState {
  if (typeof window === 'undefined') {
    const seed = createInitialSeedState();
    return {
      ...seed,
      settings: DEFAULT_SETTINGS,
      searchHistory: ['Daft Punk', 'The Weeknd', 'Lofi Chill'],
      savedCollection: [],
    };
  }

  migrateLegacyKeys();

  const hasExisting =
    window.localStorage.getItem(KEYS.PLAYLISTS) !== null ||
    window.localStorage.getItem(KEYS.HISTORY) !== null;

  if (!hasExisting) {
    const seed = createInitialSeedState();
    saveHistory(seed.history);
    saveLikedTracks(seed.likedTracks);
    savePlaylists(seed.playlists);
    saveSettings(DEFAULT_SETTINGS);
    saveSearchHistory(['Daft Punk', 'The Weeknd', 'Lofi Chill']);
    return {
      ...seed,
      settings: DEFAULT_SETTINGS,
      searchHistory: ['Daft Punk', 'The Weeknd', 'Lofi Chill'],
      savedCollection: [],
    };
  }

  const seed = createInitialSeedState();
  return {
    history: safeParse<PlayEvent[]>(
      window.localStorage.getItem(KEYS.HISTORY),
      seed.history
    ),
    likedTracks: safeParse<Track[]>(
      window.localStorage.getItem(KEYS.LIKED),
      seed.likedTracks
    ),
    playlists: safeParse<UserPlaylist[]>(
      window.localStorage.getItem(KEYS.PLAYLISTS),
      seed.playlists
    ),
    settings: migrateUiV2({
      ...DEFAULT_SETTINGS,
      ...safeParse<Partial<PlayerSettings>>(
        window.localStorage.getItem(KEYS.SETTINGS),
        {}
      ),
    }),
    searchHistory: safeParse<string[]>(
      window.localStorage.getItem(KEYS.SEARCH_HISTORY),
      ['Daft Punk', 'The Weeknd', 'Lofi Chill']
    ),
    savedCollection: safeParse<SavedCollectionItem[]>(
      window.localStorage.getItem(KEYS.SAVED_COLLECTION),
      []
    ),
  };
}

export function saveHistory(history: PlayEvent[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEYS.HISTORY, JSON.stringify(history.slice(0, 120)));
  } catch {
    // ignore quota errors
  }
}

export function saveLikedTracks(tracks: Track[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEYS.LIKED, JSON.stringify(tracks));
  } catch {
    // ignore quota errors
  }
}

export function savePlaylists(playlists: UserPlaylist[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEYS.PLAYLISTS, JSON.stringify(playlists));
  } catch {
    // ignore quota errors
  }
}

export function saveSettings(settings: PlayerSettings) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  } catch {
    // ignore quota errors
  }
}

export function saveSearchHistory(queries: string[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      KEYS.SEARCH_HISTORY,
      JSON.stringify(queries.slice(0, 12))
    );
  } catch {
    // ignore quota errors
  }
}

export function saveCollection(items: SavedCollectionItem[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEYS.SAVED_COLLECTION, JSON.stringify(items));
  } catch {
    // ignore quota errors
  }
}

export function recordTrackPlay(
  history: PlayEvent[],
  track: Track,
  nowMs = Date.now()
): PlayEvent[] {
  const idx = history.findIndex((e) => e.track.videoId === track.videoId);
  if (idx >= 0) {
    const existing = history[idx];
    const updated: PlayEvent = {
      track,
      playCount: existing.playCount + 1,
      lastPlayedAt: nowMs,
      firstPlayedAt: existing.firstPlayedAt,
    };
    return [updated, ...history.filter((_, i) => i !== idx)];
  }
  return [
    {
      track,
      playCount: 1,
      lastPlayedAt: nowMs,
      firstPlayedAt: nowMs,
    },
    ...history,
  ];
}
