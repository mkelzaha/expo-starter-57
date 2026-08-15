import type { ReactNode } from 'react';
import { type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';

import { useAppTheme } from '@/theme/theme-provider';
import type { SpacingToken } from '@/theme/tokens';

export type RowProps = {
  children: ReactNode;
  gap?: SpacingToken;
  style?: StyleProp<ViewStyle>;
};

export function Row({ children, gap = 'md', style }: RowProps) {
  const theme = useAppTheme();

  return <View style={[styles.row, { gap: theme.spacing[gap] }, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
