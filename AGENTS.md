# Expo app instructions

Read `PROJECT_STRUCTURE.md` before changing application code.

Use the exact Expo SDK 57 documentation at https://docs.expo.dev/versions/v57.0.0/ for version-sensitive APIs.

Do not mutate the project while the user is exploring or planning. Begin implementation only after the user gives an explicit start signal.

Use npm. Keep `src/app` route-only. Build complete screens or vertical slices inside `src/features`. Prefer React Native and Expo APIs, and add dependencies only for a current requirement.

App-specific technical exceptions may be appended to this file. Do not copy product scope into it.
