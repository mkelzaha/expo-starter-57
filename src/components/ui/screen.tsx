import { ScrollView, type ScrollViewProps, StyleSheet } from 'react-native';

import { useAppTheme } from '@/theme/theme-provider';

export type ScreenProps = ScrollViewProps;

export function Screen({ style, contentContainerStyle, ...props }: ScreenProps) {
  const theme = useAppTheme();

  return (
    <ScrollView
      {...props}
      contentInsetAdjustmentBehavior="automatic"
      style={[styles.root, { backgroundColor: theme.colors.background }, style]}
      contentContainerStyle={[
        styles.content,
        { padding: theme.spacing.md, gap: theme.spacing.md },
        contentContainerStyle,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
});
