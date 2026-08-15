import { type StyleProp, Text, type TextProps, type TextStyle } from 'react-native';

import { useAppTheme } from '@/theme/theme-provider';
import type { TypographyToken } from '@/theme/tokens';

type TextTone = 'default' | 'muted' | 'accent' | 'danger';

export type AppTextProps = TextProps & {
  variant?: TypographyToken;
  tone?: TextTone;
  style?: StyleProp<TextStyle>;
};

export function AppText({ variant = 'body', tone = 'default', style, ...props }: AppTextProps) {
  const theme = useAppTheme();
  const color = {
    default: theme.colors.text,
    muted: theme.colors.textMuted,
    accent: theme.colors.accent,
    danger: theme.colors.danger,
  }[tone];

  return <Text {...props} style={[theme.typography[variant], { color }, style]} />;
}
