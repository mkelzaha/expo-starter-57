# Expo app instructions

Read `PROJECT_STRUCTURE.md` completely before changing application code. It is the authority for this repository's architecture and code-placement rules.

Before planning or implementing any screen, route, or feature, also read `.agents/skills/expo-app-workflow/references/feature-development.md` completely. It is the mandatory operational companion to `PROJECT_STRUCTURE.md`; do not rely only on summaries in this file or in the skill.

Before editing, inspect the nearest existing route and feature plus the relevant exports in `src/components/ui` and definitions in `src/theme`. Follow those established patterns unless the user explicitly asks to change the shared convention.

Use the exact Expo SDK 57 documentation at https://docs.expo.dev/versions/v57.0.0/ for version-sensitive APIs.

Do not mutate the project while the user is exploring or planning. Begin implementation only after the user gives an explicit start signal.

Use npm. Keep `src/app` route-only. Build complete screens or vertical slices inside `src/features`. Prefer React Native and Expo APIs, and add dependencies only for a current requirement.

App-specific technical exceptions may be appended to this file. Do not copy product scope into it.
