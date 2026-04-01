import { Platform } from 'react-native';

/** BoilerNest — Luxe Comfort Palette */
export const Palette = {
  // Signature warmth
  amber: '#D4873D',
  amberDark: '#B06A24',
  amberLight: '#EBA265',
  gold: '#C9A96E',
  // Cooling / Air-Con
  ocean: '#1A2E4F',
  oceanLight: '#3D6B8F',
  ice: '#90C5CC',
  // Neutrals (Dark)
  obsidian: '#07090C',
  charcoal: '#111418',
  slate: '#1C2027',
  // Neutrals (Light)
  snow: '#FFFFFF',
  frost: '#F5F6F8',
  ash: '#DFE2E8',
  // Typography
  ink: '#0C0F14',
  inkMuted: '#5D687A',
  paper: '#FBFBFC',
  paperMuted: '#8D97A9',
} as const;

export const Colors = {
  light: {
    text: Palette.ink,
    textSecondary: Palette.inkMuted,
    background: Palette.frost,
    backgroundSecondary: Palette.snow,
    tint: Palette.amber,
    accent: Palette.ocean,
    icon: Palette.inkMuted,
    tabIconDefault: Palette.inkMuted,
    tabIconSelected: Palette.amber,
    card: Palette.snow,
    border: Palette.ash,
    overlay: 'rgba(7, 9, 12, 0.48)',
    glow: 'rgba(212, 135, 61, 0.12)',
  },
  dark: {
    text: Palette.paper,
    textSecondary: Palette.paperMuted,
    background: Palette.obsidian,
    backgroundSecondary: Palette.charcoal,
    tint: Palette.amber,
    accent: Palette.oceanLight,
    icon: Palette.paperMuted,
    tabIconDefault: Palette.paperMuted,
    tabIconSelected: Palette.amber,
    card: Palette.charcoal,
    border: Palette.slate,
    overlay: 'rgba(0, 0, 0, 0.68)',
    glow: 'rgba(212, 135, 61, 0.08)',
  },
};

export type ColorSchemeName = 'light' | 'dark';

export const Fonts = Platform.select({
  ios: {
    sans: 'DMSans_400Regular',
    sansMedium: 'DMSans_500Medium',
    sansBold: 'DMSans_700Bold',
    display: 'DMSerifDisplay_400Regular',
  },
  default: {
    sans: 'DMSans_400Regular',
    sansMedium: 'DMSans_500Medium',
    sansBold: 'DMSans_700Bold',
    display: 'DMSerifDisplay_400Regular',
  },
  web: {
    sans: "DM Sans, system-ui, sans-serif",
    sansMedium: "DM Sans, system-ui, sans-serif",
    sansBold: "DM Sans, system-ui, sans-serif",
    display: "'DM Serif Display', Georgia, serif",
  },
});

export const Radius = {
  xs: 8,
  sm: 14,
  md: 20,
  lg: 28,
  xl: 36,
  pill: 999,
} as const;

export const Shadow = {
  sm: {
    shadowColor: Palette.obsidian,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  md: {
    shadowColor: Palette.obsidian,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 6,
  },
  lg: {
    shadowColor: Palette.obsidian,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
  },
  glow: {
    shadowColor: Palette.amber,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 8,
  },
} as const;
