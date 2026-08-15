# Project structure

This repository is a structural Expo starter, not a product template. Replace the disposable starter feature when building the first vertical slice.

## Directories

```text
src/
  app/                 Expo Router routes only
  features/            Product capabilities and their private UI
  components/ui/       Small product-agnostic primitives
  infrastructure/      Storage, network, analytics, and native adapters when needed
  theme/               Raw values, semantic themes, and theme context
```

Create `infrastructure/` only when the app needs an external or platform capability. Keep feature-specific components inside their feature. Route files translate route parameters and render feature screens; they do not own product UI.

## Work unit

Implement a complete screen when its behavior is small. Otherwise implement the smallest useful vertical slice: user action through UI, state, persistence or native behavior, and visible result. Do not build technical layers in isolation for anticipated needs.

## Components

- Use kebab-case filenames and one primary named component export per file.
- Keep prop types beside the component and `StyleSheet.create` at the bottom.
- Prefer composition to large collections of boolean props.
- Keep private subcomponents beside their parent in a folder only when complexity requires it.
- Use a barrel file only at an intentional public boundary such as `components/ui`.
- Shared primitives may offer semantic variants and a typed `style` escape hatch. Do not recreate style properties as component props.
- Copy and own components between apps. This starter defines no cross-app synchronization or promotion process.

## State

Use component state first. Lift state inside a feature when nearby components share it. Use feature-scoped context for a stateful capability. Add a state library only when an app has a concrete need for one. The starter has no global store.

## Theme tokens

Tokens have two maps, not two values per token:

```text
raw palette value -> semantic theme role -> component
blue600           -> colors.accent      -> Button
```

`src/theme/tokens.ts` contains raw palette values and measurement scales. `src/theme/themes.ts` maps those values to the same semantic roles for light and dark themes. Components consume semantic color roles, so a future theme can change the mapping without changing component code.

Keep app personality in theme values and feature UI. Do not hard-code brand colors inside shared primitives.

## Platform scope

Target iOS and Android phones. Share product structure while retaining platform-native navigation and behavior. Use small platform-specific files when behavior genuinely differs.

Version one does not prescribe testing gates, accessibility enforcement, localization, or RTL behavior. Arabic RTL support is a known critical future capability and must be designed explicitly when introduced rather than added piecemeal.
