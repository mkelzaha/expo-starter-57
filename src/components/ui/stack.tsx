import type { ReactNode } from 'react';
import { type StyleProp, View, type ViewStyle } from 'react-native';

import { useAppTheme } from '@/theme/theme-provider';
import type { SpacingToken } from '@/theme/tokens';

export type StackProps = {
  children: ReactNode;
  gap?: SpacingToken;
  style?: StyleProp<ViewStyle>;
};

export function Stack({ children, gap = 'md', style }: StackProps) {
  const theme = useAppTheme();

  return <View style={[{ gap: theme.spacing[gap] }, style]}>{children}</View>;
}
