import { Dimensions, PixelRatio } from 'react-native';

const { width } = Dimensions.get('window');
const BASE_WIDTH = 375; // iPhone 11/12/13 base

/** Scales a size relative to screen width, rounded to nearest pixel */
export function scale(size: number): number {
  return Math.round(PixelRatio.roundToNearestPixel((size * width) / BASE_WIDTH));
}

// ─── Color Palettes ──────────────────────────────────────────────────────────

export const lightColors = {
  primary: '#6D28D9',
  primaryLight: '#EDE9FE',
  secondary: '#22C55E',
  secondaryLight: '#DCFCE7',

  background: '#F9FAFB',
  surface: '#FFFFFF',
  inputBackground: '#F3F4F6',

  textPrimary: '#111827',
  textSecondary: '#6B7280',
  placeholder: '#9CA3AF',

  border: '#E5E7EB',
  divider: '#F3F4F6',

  income: '#22C55E',
  expense: '#EF4444',
  warning: '#F59E0B',
  error: '#EF4444',
  errorLight: '#FEE2E2',

  shadow: '#000000',
  overlay: 'rgba(0,0,0,0.4)',
  statusBar: 'dark-content' as 'dark-content' | 'light-content',
};

export const darkColors: typeof lightColors = {
  primary: '#7C3AED',
  primaryLight: '#2E1065',
  secondary: '#22C55E',
  secondaryLight: '#14532D',

  background: '#0F172A',
  surface: '#1E293B',
  inputBackground: '#1E293B',

  textPrimary: '#F1F5F9',
  textSecondary: '#94A3B8',
  placeholder: '#64748B',

  border: '#334155',
  divider: '#1E293B',

  income: '#4ADE80',
  expense: '#F87171',
  warning: '#FCD34D',
  error: '#F87171',
  errorLight: '#450A0A',

  shadow: '#000000',
  overlay: 'rgba(0,0,0,0.6)',
  statusBar: 'light-content' as 'dark-content' | 'light-content',
};

export type Colors = typeof lightColors;

// ─── Typography ───────────────────────────────────────────────────────────────

export const typography = {
  h1: { fontSize: scale(28), fontWeight: '700' as const, lineHeight: scale(36) },
  h2: { fontSize: scale(22), fontWeight: '600' as const, lineHeight: scale(30) },
  h3: { fontSize: scale(18), fontWeight: '600' as const, lineHeight: scale(26) },
  h4: { fontSize: scale(16), fontWeight: '600' as const, lineHeight: scale(24) },
  body1: { fontSize: scale(16), fontWeight: '400' as const, lineHeight: scale(24) },
  body2: { fontSize: scale(14), fontWeight: '400' as const, lineHeight: scale(22) },
  label: { fontSize: scale(14), fontWeight: '500' as const, lineHeight: scale(20) },
  caption: { fontSize: scale(12), fontWeight: '400' as const, lineHeight: scale(18) },
  button: { fontSize: scale(16), fontWeight: '600' as const, lineHeight: scale(24) },
};

// ─── Spacing ──────────────────────────────────────────────────────────────────

export const spacing = {
  xs: scale(4),
  sm: scale(8),
  md: scale(12),
  lg: scale(16),
  xl: scale(20),
  xxl: scale(24),
  xxxl: scale(32),
  section: scale(40),
};

// ─── Border Radius ────────────────────────────────────────────────────────────

export const borderRadius = {
  sm: scale(6),
  md: scale(10),
  lg: scale(16),
  xl: scale(24),
  full: 9999,
};

// ─── Theme Object ─────────────────────────────────────────────────────────────

export type ThemeMode = 'light' | 'dark';

export type Theme = {
  mode: ThemeMode;
  colors: Colors;
  typography: typeof typography;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
};

export const createTheme = (mode: ThemeMode): Theme => ({
  mode,
  colors: mode === 'dark' ? darkColors : lightColors,
  typography,
  spacing,
  borderRadius,
});
