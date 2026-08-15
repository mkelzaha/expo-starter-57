import { StyleSheet, View, type ViewProps } from 'react-native';

import { useAppTheme } from '@/theme/theme-provider';

export type SeparatorProps = ViewProps;

export function Separator({ style, ...props }: SeparatorProps) {
  const theme = useAppTheme();

  return <View {...props} style={[styles.separator, { backgroundColor: theme.colors.border }, style]} />;
}

const styles = StyleSheet.create({
  separator: {
    height: StyleSheet.hairlineWidth,
    alignSelf: 'stretch',
  },
});
