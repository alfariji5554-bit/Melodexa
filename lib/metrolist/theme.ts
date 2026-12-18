import type { AccentPreset, PlayerSettings, Track } from './types';

export interface MetrolistColorTokens {
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  primarySoft: string;
  ring: string;
  bg: string;
  surface: string;
  surfaceHigh: string;
  border: string;
  swatch: string;
  label: string;
  ink: string;
  /** Solid fill for buttons and bars (pastel in neobrutalism, equals primary otherwise) */
  fill: string;
}

interface AccentPalette {
  label: string;
  swatch: string;
  dark: {
    primary: string;
    onPrimary: string;
    primaryContainer: string;
    onPrimaryContainer: string;
    primarySoft: string;
    ring: string;
  };
  light: {
    primary: string;
    onPrimary: string;
    primaryContainer: string;
    onPrimaryContainer: string;
    primarySoft: string;
    ring: string;
  };
}

/**
 * Authentic Material 3 / Metrolist (GitHub) tonal color schemes.
 * Default seed matches Metrolist's DefaultThemeColor (Material Blue 0xFF4285F4).
 */
export const METROLIST_ACCENT_PALETTES: Record<AccentPreset, AccentPalette> = {
  metrolist: {
    label: 'Melodexa Blue',
    swatch: '#4285F4',
    dark: {
      primary: '#A8C7FA',
      onPrimary: '#062E6F',
      primaryContainer: '#0842A0',
      onPrimaryContainer: '#D3E3FD',
      primarySoft: 'rgba(168, 199, 250, 0.14)',
      ring: 'rgba(168, 199, 250, 0.45)',
    },
    light: {
      primary: '#1B5FC7',
      onPrimary: '#FFFFFF',
      primaryContainer: '#D8E5FF',
      onPrimaryContainer: '#001B3F',
      primarySoft: 'rgba(27, 95, 199, 0.12)',
      ring: 'rgba(27, 95, 199, 0.35)',
    },
  },
  rose: {
    label: 'Crimson',
    swatch: '#ED5564',
    dark: {
      primary: '#FFB2B9',
      onPrimary: '#67001B',
      primaryContainer: '#8E132E',
      onPrimaryContainer: '#FFDADC',
      primarySoft: 'rgba(255, 178, 185, 0.14)',
      ring: 'rgba(255, 178, 185, 0.45)',
    },
    light: {
      primary: '#C02942',
      onPrimary: '#FFFFFF',
      primaryContainer: '#FFDADC',
      onPrimaryContainer: '#40000D',
      primarySoft: 'rgba(192, 41, 66, 0.11)',
      ring: 'rgba(192, 41, 66, 0.35)',
    },
  },
  emerald: {
    label: 'Sage Green',
    swatch: '#34A853',
    dark: {
      primary: '#8CD9A3',
      onPrimary: '#00391B',
      primaryContainer: '#00522A',
      onPrimaryContainer: '#B4F2C4',
      primarySoft: 'rgba(140, 217, 163, 0.14)',
      ring: 'rgba(140, 217, 163, 0.45)',
    },
    light: {
      primary: '#196B38',
      onPrimary: '#FFFFFF',
      primaryContainer: '#B4F2C4',
      onPrimaryContainer: '#00210D',
      primarySoft: 'rgba(25, 107, 56, 0.11)',
      ring: 'rgba(25, 107, 56, 0.35)',
    },
  },
  violet: {
    label: 'Monet Violet',
    swatch: '#8B6CE8',
    dark: {
      primary: '#CFC0FF',
      onPrimary: '#351D75',
      primaryContainer: '#4C368D',
      onPrimaryContainer: '#E9DDFF',
      primarySoft: 'rgba(207, 192, 255, 0.14)',
      ring: 'rgba(207, 192, 255, 0.45)',
    },
    light: {
      primary: '#5F45A6',
      onPrimary: '#FFFFFF',
      primaryContainer: '#E9DDFF',
      onPrimaryContainer: '#1D0061',
      primarySoft: 'rgba(95, 69, 166, 0.11)',
      ring: 'rgba(95, 69, 166, 0.35)',
    },
  },
  amber: {
    label: 'Warm Amber',
    swatch: '#D98A2B',
    dark: {
      primary: '#F8BD72',
      onPrimary: '#472900',
      primaryContainer: '#663D00',
      onPrimaryContainer: '#FFDCBA',
      primarySoft: 'rgba(248, 189, 114, 0.14)',
      ring: 'rgba(248, 189, 114, 0.45)',
    },
    light: {
      primary: '#9A5B00',
      onPrimary: '#FFFFFF',
      primaryContainer: '#FFDCBA',
      onPrimaryContainer: '#311A00',
      primarySoft: 'rgba(154, 91, 0, 0.11)',
      ring: 'rgba(154, 91, 0, 0.35)',
    },
  },
  ocean: {
    label: 'Ocean Teal',
    swatch: '#14A3A3',
    dark: {
      primary: '#7FD9DA',
      onPrimary: '#003738',
      primaryContainer: '#004F51',
      onPrimaryContainer: '#9CF1F2',
      primarySoft: 'rgba(127, 217, 218, 0.14)',
      ring: 'rgba(127, 217, 218, 0.45)',
    },
    light: {
      primary: '#006A6B',
      onPrimary: '#FFFFFF',
      primaryContainer: '#9CF1F2',
      onPrimaryContainer: '#002020',
      primarySoft: 'rgba(0, 106, 107, 0.11)',
      ring: 'rgba(0, 106, 107, 0.35)',
    },
  },
  sunset: {
    label: 'Sunset Coral',
    swatch: '#F2704F',
    dark: {
      primary: '#FFB59F',
      onPrimary: '#5F1600',
      primaryContainer: '#852400',
      onPrimaryContainer: '#FFDBD0',
      primarySoft: 'rgba(255, 181, 159, 0.14)',
      ring: 'rgba(255, 181, 159, 0.45)',
    },
    light: {
      primary: '#B23A1A',
      onPrimary: '#FFFFFF',
      primaryContainer: '#FFDBD0',
      onPrimaryContainer: '#3A0A00',
      primarySoft: 'rgba(178, 58, 26, 0.11)',
      ring: 'rgba(178, 58, 26, 0.35)',
    },
  },
  lime: {
    label: 'Fresh Lime',
    swatch: '#8CB80F',
    dark: {
      primary: '#BFD95A',
      onPrimary: '#2A3400',
      primaryContainer: '#3D4A00',
      onPrimaryContainer: '#DBF574',
      primarySoft: 'rgba(191, 217, 90, 0.14)',
      ring: 'rgba(191, 217, 90, 0.45)',
    },
    light: {
      primary: '#566500',
      onPrimary: '#FFFFFF',
      primaryContainer: '#DBF574',
      onPrimaryContainer: '#171E00',
      primarySoft: 'rgba(86, 101, 0, 0.11)',
      ring: 'rgba(86, 101, 0, 0.35)',
    },
  },
  indigo: {
    label: 'Deep Indigo',
    swatch: '#4F5BD5',
    dark: {
      primary: '#BCC2FF',
      onPrimary: '#1B2478',
      primaryContainer: '#323E9E',
      onPrimaryContainer: '#DEE0FF',
      primarySoft: 'rgba(188, 194, 255, 0.14)',
      ring: 'rgba(188, 194, 255, 0.45)',
    },
    light: {
      primary: '#4450B8',
      onPrimary: '#FFFFFF',
      primaryContainer: '#DEE0FF',
      onPrimaryContainer: '#000A63',
      primarySoft: 'rgba(68, 80, 184, 0.11)',
      ring: 'rgba(68, 80, 184, 0.35)',
    },
  },
  sakura: {
    label: 'Sakura Pink',
    swatch: '#E0679E',
    dark: {
      primary: '#FFB0D0',
      onPrimary: '#5E1139',
      primaryContainer: '#7E2951',
      onPrimaryContainer: '#FFD8E6',
      primarySoft: 'rgba(255, 176, 208, 0.14)',
      ring: 'rgba(255, 176, 208, 0.45)',
    },
    light: {
      primary: '#A83B73',
      onPrimary: '#FFFFFF',
      primaryContainer: '#FFD8E6',
      onPrimaryContainer: '#3A0522',
      primarySoft: 'rgba(168, 59, 115, 0.11)',
      ring: 'rgba(168, 59, 115, 0.35)',
    },
  },
  graphite: {
    label: 'Graphite',
    swatch: '#8A8F98',
    dark: {
      primary: '#C9CDD4',
      onPrimary: '#1F2329',
      primaryContainer: '#383D45',
      onPrimaryContainer: '#E4E8EF',
      primarySoft: 'rgba(201, 205, 212, 0.14)',
      ring: 'rgba(201, 205, 212, 0.45)',
    },
    light: {
      primary: '#3F454E',
      onPrimary: '#FFFFFF',
      primaryContainer: '#E1E4EA',
      onPrimaryContainer: '#12151A',
      primarySoft: 'rgba(63, 69, 78, 0.11)',
      ring: 'rgba(63, 69, 78, 0.35)',
    },
  },
};

const DYNAMIC_PRESET_ORDER: AccentPreset[] = [
  'metrolist',
  'violet',
  'rose',
  'emerald',
  'amber',
  'ocean',
  'sunset',
  'indigo',
  'sakura',
];

function hashVideoId(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h * 33 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/**
 * Deterministically resolves the active Metrolist Material 3 palette.
 * - Supports Pure Black AMOLED (#000000) when theme === 'dark' and pureBlack === true.
 * - When dynamicColor is enabled and a track is playing, derives a cohesive Material You
 *   seed from the track without expensive canvas pixel-readbacks on low-end phones.
 */
export function resolveMetrolistTheme(
  settings: Pick<
    PlayerSettings,
    'theme' | 'pureBlack' | 'dynamicColor' | 'accentPreset'
  > & { uiStyle?: PlayerSettings['uiStyle'] },
  currentTrack?: Pick<Track, 'videoId' | 'title'> | null
): {
  activePreset: AccentPreset;
  tokens: MetrolistColorTokens;
} {
  const isDark = settings.theme === 'dark';
  const activePreset: AccentPreset =
    settings.dynamicColor && currentTrack?.videoId
      ? DYNAMIC_PRESET_ORDER[
          hashVideoId(currentTrack.videoId) % DYNAMIC_PRESET_ORDER.length
        ]
      : settings.accentPreset || 'metrolist';

  const palette = METROLIST_ACCENT_PALETTES[activePreset] || METROLIST_ACCENT_PALETTES.metrolist;
  const accent = isDark ? palette.dark : palette.light;

  const uiStyle = settings.uiStyle || 'material';
  let accentTokens = accent;
  let surfaces: {
    bg: string;
    surface: string;
    surfaceHigh: string;
    border: string;
  };
  let ink = isDark ? '#FFFFFF' : '#0F172A';
  let fill = accent.primary;

  if (uiStyle === 'neobrutalism') {
    // Warm paper canvas, solid ink outlines, saturated fills with dark text.
    ink = isDark ? '#F5EFE3' : '#14110F';
    accentTokens = {
      ...accent,
      onPrimary: '#14110F',
      onPrimaryContainer: isDark ? accent.onPrimaryContainer : '#14110F',
    };
    fill = palette.dark.primary;
    surfaces = isDark
      ? {
          bg: settings.pureBlack ? '#0A0908' : '#17140F',
          surface: '#221E17',
          surfaceHigh: '#2E2920',
          border: ink,
        }
      : {
          bg: '#FFF6E5',
          surface: '#FFFFFF',
          surfaceHigh: '#FFE9BF',
          border: ink,
        };
  } else if (uiStyle === 'paper') {
    surfaces = isDark
      ? {
          bg: settings.pureBlack ? '#0B0A08' : '#1B1915',
          surface: '#252219',
          surfaceHigh: '#2F2B20',
          border: 'rgba(240, 232, 214, 0.12)',
        }
      : {
          bg: '#F4EFE4',
          surface: '#FBF8F1',
          surfaceHigh: '#EAE3D2',
          border: 'rgba(60, 48, 24, 0.14)',
        };
  } else {
    surfaces = isDark
      ? settings.pureBlack
        ? {
            bg: '#000000',
            surface: '#0C0C0F',
            surfaceHigh: '#16161B',
            border: 'rgba(255, 255, 255, 0.10)',
          }
        : {
            bg: '#111216',
            surface: '#1A1B20',
            surfaceHigh: '#23252C',
            border: 'rgba(255, 255, 255, 0.08)',
          }
      : {
          bg: '#F7F8FC',
          surface: '#FFFFFF',
          surfaceHigh: '#EDF0F7',
          border: 'rgba(15, 23, 42, 0.08)',
        };
  }

  return {
    activePreset,
    tokens: {
      ...accentTokens,
      ...surfaces,
      ink,
      fill,
      swatch: palette.swatch,
      label: palette.label,
    },
  };
}
