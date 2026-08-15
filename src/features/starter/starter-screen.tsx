import { StyleSheet, View } from 'react-native';

import { AppText, Screen, Separator, Stack } from '@/components/ui';
import { useAppTheme } from '@/theme/theme-provider';

export function StarterScreen() {
  const theme = useAppTheme();

  return (
    <Screen>
      <View style={styles.centered}>
        <Stack gap="lg" style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <Stack gap="sm">
            <AppText variant="title">Expo app starter</AppText>
            <AppText tone="muted">Replace this disposable feature with your first vertical slice.</AppText>
          </Stack>
          <Separator />
          <AppText variant="caption" tone="muted">
            Structure and conventions live in PROJECT_STRUCTURE.md.
          </AppText>
        </Stack>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
  },
  card: {
    padding: 24,
    borderRadius: 20,
    borderCurve: 'continuous',
  },
});
