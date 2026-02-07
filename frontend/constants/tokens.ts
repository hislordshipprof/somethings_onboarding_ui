import { TextStyle } from 'react-native';

// ─── Colors ──────────────────────────────────────────────
const colors = {
  background: '#F7F5F1',
  textPrimary: '#1F1E1D',
  textSecondary: '#6B6B6B',
  accent: '#F26522',
  cardBg: '#FFFFFF',
  cardBorder: '#E8E5E0',
  buttonBg: '#1F1E1D',
  buttonText: '#FFFFFF',
  black: '#1F1E1D',
} as const;

// ─── Typography ──────────────────────────────────────────
const typography = {
  h1: {
    fontFamily: 'Inter_700Bold',
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 32 * 1.05,
    letterSpacing: 32 * -0.025,
  },
  h2: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    fontWeight: '700' as const,
    lineHeight: 22 * 1.1,
    letterSpacing: 22 * -0.015,
  },
  sectionTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 16 * 1.3,
  },
  body: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    fontWeight: '400' as const,
    lineHeight: 15 * 1.4,
  },
  caption: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 14 * 1.4,
  },
  tag: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    fontWeight: '500' as const,
  },
  matchingText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 16 * 1.4,
    letterSpacing: 0,
  },
} satisfies Record<string, TextStyle>;

// ─── Spacing ─────────────────────────────────────────────
const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  screenPadding: 20,
  cardRadius: 16,
  cardPadding: 16,
  sectionGap: 16,
} as const;

// ─── Animation Timing ────────────────────────────────────
const animation = {
  FADE_DURATION: 400,
  SLIDE_DURATION: 500,
  SPRING_DAMPING: 15,
  TEXT_CYCLE_INTERVAL: 700,
  STAGGER_DELAY: 80,
  REVEAL_HOLD: 1500,
  LAST_ITEM_HOLD: 800,
} as const;

// ─── Exported Token Object ───────────────────────────────
export const tokens = {
  colors,
  typography,
  spacing,
  animation,
} as const;
