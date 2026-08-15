# Developing screens and features

Use this guide for every task that adds or changes a screen, route, or feature in the Expo starter or an app cloned from it. Read the repository's `PROJECT_STRUCTURE.md` first. That document defines the architecture; this guide explains how to apply it while implementing.

## Contents

1. Required inspection
2. Choose the work unit
3. Decide where code belongs
4. Build the route and feature
5. Manage state and external capabilities
6. Apply UI and theme conventions
7. Handle platform differences
8. Finish the slice

## Required inspection

Before proposing file changes or editing code:

1. Read `AGENTS.md` and `PROJECT_STRUCTURE.md` completely.
2. Inspect `src/app/_layout.tsx` and the nearest existing route.
3. Inspect the nearest existing feature with similar behavior.
4. Inspect `src/components/ui/index.ts` and the primitives relevant to the task.
5. Inspect `src/theme/tokens.ts`, `src/theme/themes.ts`, and `src/theme/theme-provider.tsx` before adding styles or colors.
6. Check `package.json` before proposing a dependency.
7. Use the relevant installed Expo skill for version-specific APIs, navigation, data fetching, or native capabilities.

Do not copy an example mechanically when the current repository already contains a more relevant established pattern.

## Choose the work unit

Use a completed screen when the requested behavior can live coherently in one feature screen with local state. Use a vertical slice when the behavior crosses multiple concerns. A vertical slice must deliver the smallest useful path through:

```text
user action -> UI -> state -> persistence or native behavior -> visible result
```

Do not implement anticipated layers without the user-visible behavior that needs them. Do not build a complete navigation tree, component library, database layer, or service layer for future work.

## Decide where code belongs

Use ownership to place each file:

| Code responsibility | Location | Rule |
| --- | --- | --- |
| Expo Router entry point | `src/app` | Translate route inputs, configure navigation concerns, and render a feature screen. |
| Product screen and behavior | `src/features/<feature>` | Keep the feature's UI, state, hooks, types, and helpers together. |
| Feature-private component | `src/features/<feature>/components` | Create this folder only when extracting the component improves the feature. |
| Application-wide UI primitive | `src/components/ui` | Add only small, product-agnostic building blocks with intentional public exports. |
| Storage, network, analytics, or native boundary | `src/infrastructure` | Add only when the current slice needs a real external or platform capability. |
| Raw values and semantic themes | `src/theme` | Keep raw scales separate from semantic roles consumed by components. |

Default uncertain product code to the owning feature. Do not move code into shared UI merely because another app might need it. Do not add a shared runtime package, cross-app synchronization, or formal promotion process. Change the starter itself only when the user explicitly identifies a proven default; never move unstable behavior into another project.

For a small screen, prefer:

```text
src/
  app/settings.tsx
  features/settings/settings-screen.tsx
```

For a larger vertical slice, grow the feature only as needed:

```text
src/
  app/player.tsx
  features/audio-player/
    audio-player-screen.tsx
    components/
      playback-controls.tsx
      progress-display.tsx
    use-audio-player.ts
    types.ts
  infrastructure/
    audio/
      audio-session.ts
```

The example names illustrate ownership, not a requirement to create every file or directory.

## Build the route and feature

Keep the route thin. Use a default export because Expo Router requires it, and import a named feature-screen export:

```tsx
import { SettingsScreen } from '@/features/settings/settings-screen';

export default function SettingsRoute() {
  return <SettingsScreen />;
}
```

A route may read and normalize route parameters and configure route-level navigation options. It must not own product layout, business state, persistence, or feature-specific subcomponents. Keep shared stack or tab configuration in the appropriate `_layout.tsx`.

Build the feature screen from the starter's shared primitives before adding new primitives:

```tsx
import { StyleSheet, View } from 'react-native';

import { AppText, Screen, Stack } from '@/components/ui';
import { useAppTheme } from '@/theme/theme-provider';

export function SettingsScreen() {
  const theme = useAppTheme();

  return (
    <Screen>
      <Stack gap="md">
        <AppText variant="title">Settings</AppText>
        <View style={[styles.section, { backgroundColor: theme.colors.surface }]} />
      </Stack>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: {
    minHeight: 120,
  },
});
```

Follow these file conventions:

- Use kebab-case filenames.
- Prefer one primary named component export per file.
- Keep prop types beside their component.
- Keep private helpers and subcomponents in the feature; extract them only when complexity warrants it.
- Put `StyleSheet.create` at the bottom of the file.
- Prefer composition over collections of boolean props.
- Use barrel files only at deliberate public boundaries such as `src/components/ui/index.ts`.

## Manage state and external capabilities

Escalate state only when the current implementation needs it:

1. Keep state in the component that owns it.
2. Lift state within the feature when nearby components share it.
3. Use a feature-scoped hook or context for a stateful capability spanning the feature.
4. Add a state library only when a concrete app requirement is awkward with those options.

Keep feature policy in the feature. Put an adapter in `src/infrastructure` only when code crosses a real storage, network, analytics, or native boundary. Give the adapter an interface shaped by the current feature, not imagined future consumers.

Prefer React Native and Expo APIs. Add a third-party dependency only for a current requirement after checking whether the installed Expo version or an existing package already supplies the capability. Use the relevant Expo skill for exact, version-sensitive setup.

## Apply UI and theme conventions

Use existing primitives and semantic theme roles first. Product components consume `theme.colors`, `theme.spacing`, `theme.radius`, and `theme.typography`; do not hard-code app personality into shared primitives.

When the current design genuinely needs a missing semantic role:

1. Add any required raw value to `src/theme/tokens.ts`.
2. Add the typed semantic role to `SemanticColors` in `src/theme/themes.ts`.
3. Map the role in both light and dark themes.
4. Consume the semantic role from the component.

Do not expose raw palette entries as component meaning. Do not create separate ad hoc color branches inside product components when a semantic role expresses the intent.

Shared primitives may expose named semantic variants and a typed `style` escape hatch. Do not mirror arbitrary React Native style properties as props. Keep app-specific visual personality in theme mappings and feature composition.

## Handle platform differences

Share feature structure and public component interfaces across iOS and Android while retaining platform-native navigation and behavior. Start with one implementation. When behavior genuinely differs, use a small platform-specific file such as:

```text
playback-menu.ios.tsx
playback-menu.android.tsx
```

Keep the same exports and prop contract in both files so callers remain platform-agnostic. Do not fork an entire feature for a small native difference.

Target phones only. Do not introduce tablet-specific layouts, accessibility enforcement, localization, or RTL as implicit requirements. Arabic RTL is a known critical future capability; when the user brings it into scope, treat it as an explicit architecture change rather than adding isolated direction fixes.

## Finish the slice

Before handoff, verify that:

- Every route remains a thin adapter to a feature screen.
- Product behavior and private UI remain owned by the feature.
- Shared primitives are product-agnostic and deliberately exported.
- State uses the least complex level that supports the current behavior.
- Infrastructure and dependencies exist only for capabilities used by the slice.
- Components use semantic themes and both theme mappings remain type-complete.
- Platform-specific implementations keep matching interfaces.
- The requested user action reaches a visible result end to end.
- Relevant safe checks pass without turning tests, coverage, or review steps into permanent project policy.

If the task reveals that an established convention must change, stop treating it as an ordinary feature implementation. Explain the conflict and obtain explicit direction before editing the starter, this skill, or the shared workflow.
