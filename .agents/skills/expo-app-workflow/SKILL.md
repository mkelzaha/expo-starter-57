---
name: expo-app-workflow
description: Build small, opinionated React Native apps with Expo using a reusable personal workflow and starter repository. Use when planning or starting a greenfield Expo app, cloning the personal Expo starter, deciding where Expo code belongs, implementing or reviewing screens, routes, features, state, native behavior, typed themes, or shared UI primitives, choosing app dependencies, or deliberately updating the personal Expo workflow or starter.
---

# Expo App Workflow

Use an opinionated, minimal workflow for shipping multiple app-specific Expo projects without building a shared runtime design-system package.

## Establish authorization

Respect the host's existing planning and implementation modes. Do not create additional skill-defined modes or approval gates.

- While the user is exploring, comparing, planning, or refining an idea, inspect and advise without changing files.
- Begin mutations only after the user gives an explicit implementation signal such as "start", "build it", "implement", or "proceed".
- After that signal, continue routine implementation autonomously within the agreed scope.
- Require explicit direction before changing this repository skill or the shared starter repository. Ordinary changes inside a cloned app do not require repeated approval.

## Set up Expo skills

Check whether the Expo skills referenced below are installed before relying on them. If they are missing, tell the user that **the user must install them** by running:

```bash
npx skills@latest add expo/skills --skill '*'
```

Do not run this installation command on the user's behalf unless they explicitly ask. Continue once the skills are available.

## Read required documents

Read [references/workflow.md](references/workflow.md) completely before planning structure, starting an app, or implementing product code.

For every task that adds or changes a screen, route, or feature, also read [references/feature-development.md](references/feature-development.md) completely before planning the change or editing files. This is mandatory task guidance, not optional background reading.

When working inside the starter or an app cloned from it, read the repository's `AGENTS.md` and `PROJECT_STRUCTURE.md` completely. Treat `PROJECT_STRUCTURE.md` as the architecture authority and the feature-development reference as its operational companion. If they disagree, follow `PROJECT_STRUCTURE.md` and call out the mismatch rather than silently choosing a new convention.

Read [references/starter.md](references/starter.md) only when creating a new project or updating the starter.

Use relevant installed Expo skills for version-specific procedures instead of copying their documentation here:

- Use `expo-project-structure` and `expo-router` for greenfield layout and navigation.
- Use `expo-native-ui` for native-feeling screens and current Expo UI APIs.
- Use `expo-data-fetching` for any network request or server-state decision.
- Use feature-specific Expo or EAS skills only when the app actually needs that capability.

User decisions and repository instructions override those defaults.

## Start a project

Before implementation, capture a compact brief in the conversation: purpose, intended user, v1 behaviors, native capabilities, local versus remote data, and visual direction. Keep it short and do not add a mandatory product-brief file to the starter.

After the implementation signal:

1. Resolve the GitHub starter repository URL from the user, project context, or configured environment.
2. Run `scripts/clone-starter.sh <repository-url> <target-directory>`.
3. Read the cloned `AGENTS.md` and `PROJECT_STRUCTURE.md` completely.
4. Replace the disposable starter feature with the first complete screen or vertical slice.
5. Customize app identity and install only dependencies required by the current slice.

Use the local fallback in [references/starter.md](references/starter.md) only before the template has been published to GitHub.

## Build product code

- Follow [references/feature-development.md](references/feature-development.md) for the placement and implementation sequence of every screen, route, or feature task.
- Treat a complete screen as a useful milestone and a vertical slice as the default implementation unit.
- Keep Expo Router files route-only.
- Place product behavior and private UI in feature folders.
- Keep the UI primitive layer small and product-agnostic.
- Prefer component state, then lifted feature state, then feature-scoped context. Add a state library only for a concrete need.
- Prefer React Native and Expo APIs. Keep dependencies minimal.
- Use React Native `StyleSheet`, typed theme tokens, named variants, and typed `style` escape hatches.
- Share structure across iOS and Android while retaining platform-native behavior.
- Copy and own code between apps. Do not introduce a cross-app component package or synchronization process.

Do not impose testing gates, coverage targets, accessibility enforcement, localization, or RTL support. Arabic RTL is a critical future expansion: when it first enters an app's scope, treat it as an explicit architecture change and design it holistically rather than adding isolated direction fixes.

## Evolve shared artifacts

Change this repository skill or shared starter only when the user explicitly asks. Classify the change before editing:

- Repeated workflow convention: update this skill or its workflow reference.
- Proven implementation default: update the starter repository.
- App-specific behavior: leave it in the app.
- Unstable behavior: leave it in the originating app and do not carry it into another project.

Do not silently migrate existing apps when the starter changes.
