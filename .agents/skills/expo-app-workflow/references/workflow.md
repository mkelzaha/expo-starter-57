# Expo app workflow

## Contents

1. Principles
2. Compact brief
3. Project architecture
4. Implementation loop
5. Screen and feature tasks
6. UI foundations
7. State and dependencies
8. Shared artifact boundaries

## Principles

- Optimize for shipping many experiments, discovering personal taste, and developing reusable engineering defaults.
- Give every app its own visual personality.
- Target iOS and Android phones equally while retaining native behavior on each.
- Begin with personal use, then friend distribution, then public availability if worthwhile.
- Use an open-ended learning schedule with milestone gates: working locally, useful as a daily driver, and installable by friends.
- Prefer one opinionated default with escape hatches justified by a concrete app need.
- Do not mutate until the user gives an explicit implementation signal.

## Compact brief

Capture these decisions in the conversation before scaffolding:

- App purpose
- Intended user
- Core v1 behaviors
- Explicit non-goals when scope is ambiguous
- Native capabilities
- Local versus remote data
- App-specific visual references or direction

This brief guides the current app. It is not the starter's structural documentation and does not need a mandatory file.

## Project architecture

Use a feature-first hybrid:

```text
src/
  app/                 route files only
  features/            product behavior and private UI
  components/ui/       product-agnostic primitives
  infrastructure/      external and native adapters when required
  theme/               typed tokens and theme context
```

Create directories only when used. A route translates route inputs and renders a feature screen. A feature owns its components, hooks, types, and logic. Infrastructure wraps storage, networking, analytics, or native integrations without becoming a speculative service layer.

Use kebab-case filenames, one primary named component per file, colocated prop types, and `StyleSheet.create` at the bottom. Use barrels only at deliberate public boundaries.

## Implementation loop

Build a complete screen when its behavior is small. Otherwise build the smallest useful vertical slice:

```text
user action -> UI -> state -> persistence/native behavior -> visible result
```

Do not build an entire component library, database layer, navigation tree, or service layer for anticipated future requirements.

The workflow does not prescribe tests, quality gates, coverage, or mandatory review checklists. The agent may perform safe checks needed to verify its own changes, but must not turn them into project policy.

## Screen and feature tasks

Read [feature-development.md](feature-development.md) completely before planning or implementing any screen, route, or feature. It translates the starter's `PROJECT_STRUCTURE.md` conventions into an operational placement and implementation workflow. `PROJECT_STRUCTURE.md` remains authoritative if the two ever disagree.

## UI foundations

Use React Native `StyleSheet` initially. Tailwind-style utilities may be considered later but are not part of starter v1.

Maintain two separate token maps:

1. Raw values such as `palette.blue600`, `spacing.md`, and `radius.lg`.
2. Semantic theme roles such as `colors.accent`, `colors.surface`, and `colors.textMuted`.

Each theme implements the same semantic roles with different raw mappings. Components consume semantic roles, not palette values. Multiple themes therefore do not create a two-entry object per token; they create multiple complete semantic maps.

Starter primitives are `AppText`, `Button`, `IconButton`, `Screen`, `Stack`, `Row`, and `Separator`. Add other primitives only through an intentional starter change.

Primitives may expose semantic variants and a typed `style` escape hatch. Do not create props that merely duplicate arbitrary style properties.

## State and dependencies

Use component state first. Lift state inside a feature when nearby components share it. Use feature-scoped context for a stateful capability. Add a state library only when a concrete app becomes awkward without one.

Prefer React Native and Expo packages. Add a third-party dependency only for a current requirement. The starter does not include a global store, server-state client, form library, validation library, database, ORM, localization package, or test framework.

Use npm for package management.

## Shared artifact boundaries

- Repository skill: workflow and decisions.
- Starter repository: executable defaults and structural documentation.
- Per-app `AGENTS.md`: commands and app-specific technical exceptions.
- App code: implementation truth.

Copy and own code between apps. Do not require synchronization, formal promotion criteria, or a shared runtime package. Update the starter only when the user deliberately identifies a proven default. Never carry unstable behavior into the next project.
