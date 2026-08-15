export const palette = {
  white: '#FFFFFF',
  neutral50: '#F7F7F8',
  neutral100: '#ECECEF',
  neutral300: '#C8C8CE',
  neutral600: '#606068',
  neutral800: '#252529',
  neutral900: '#17171A',
  black: '#000000',
  blue400: '#4D9CFF',
  blue600: '#1769E0',
  red400: '#F36A70',
  red600: '#C9323B',
} as const;

export const spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  none: 0,
  sm: 8,
  md: 12,
  lg: 20,
  full: 999,
} as const;

export const typography = {
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  label: { fontSize: 16, lineHeight: 20, fontWeight: '600' },
  title: { fontSize: 32, lineHeight: 38, fontWeight: '700' },
  heading: { fontSize: 22, lineHeight: 28, fontWeight: '700' },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
} as const;

export type SpacingToken = keyof typeof spacing;
export type RadiusToken = keyof typeof radius;
export type TypographyToken = keyof typeof typography;
