import type { ReactNode } from 'react';
import {
  Pressable,
  type PressableProps,
  type StyleProp,
  StyleSheet,
  type ViewStyle,
} from 'react-native';

import { useAppTheme } from '@/theme/theme-provider';

import { AppText } from './app-text';

type ButtonTone = 'primary' | 'secondary' | 'destructive';
type ButtonSize = 'small' | 'medium' | 'large';

export type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  children: ReactNode;
  tone?: ButtonTone;
  size?: ButtonSize;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  children,
  tone = 'primary',
  size = 'medium',
  disabled,
  style,
  ...props
}: ButtonProps) {
  const theme = useAppTheme();
  const backgroundColor = {
    primary: theme.colors.accent,
    secondary: theme.colors.surfaceMuted,
    destructive: theme.colors.danger,
  }[tone];
  const textColor =
    tone === 'secondary'
      ? theme.colors.text
      : tone === 'destructive'
        ? theme.colors.onDanger
        : theme.colors.onAccent;

  return (
    <Pressable
      {...props}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        styles[size],
        { backgroundColor },
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <AppText variant="label" style={{ color: textColor }}>
        {children}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderCurve: 'continuous',
  },
  small: {
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  medium: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  large: {
    minHeight: 52,
    paddingHorizontal: 20,
    borderRadius: 16,
  },
  pressed: {
    opacity: 0.72,
  },
  disabled: {
    opacity: 0.4,
  },
});
