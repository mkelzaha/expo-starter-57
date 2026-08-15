import { palette, radius, spacing, typography } from './tokens';

export type SemanticColors = {
  background: string;
  surface: string;
  surfaceMuted: string;
  text: string;
  textMuted: string;
  accent: string;
  onAccent: string;
  border: string;
  danger: string;
  onDanger: string;
};

function createTheme(colors: SemanticColors) {
  return {
    colors,
    spacing,
    radius,
    typography,
  };
}

const lightColors: SemanticColors = {
  background: palette.white,
  surface: palette.neutral50,
  surfaceMuted: palette.neutral100,
  text: palette.neutral900,
  textMuted: palette.neutral600,
  accent: palette.blue600,
  onAccent: palette.white,
  border: palette.neutral300,
  danger: palette.red600,
  onDanger: palette.white,
};

const darkColors: SemanticColors = {
  background: palette.neutral900,
  surface: palette.neutral800,
  surfaceMuted: palette.black,
  text: palette.neutral50,
  textMuted: palette.neutral300,
  accent: palette.blue400,
  onAccent: palette.black,
  border: palette.neutral600,
  danger: palette.red400,
  onDanger: palette.black,
};

export const themes = {
  light: createTheme(lightColors),
  dark: createTheme(darkColors),
} as const;

export type AppTheme = (typeof themes)[keyof typeof themes];
