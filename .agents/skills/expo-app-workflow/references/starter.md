# Starter repository

## Current state

The local template repository is:

```text
/Users/zahaby/Dev/personal/side-projects/quraan/expo-app-starter
```

It is ready to push to GitHub but has no configured remote yet. Until a GitHub URL is configured, use that local repository as a fallback source only on this machine.

## Starting from GitHub

Prefer the GitHub repository once published:

```bash
scripts/clone-starter.sh <github-repository-url> <target-directory>
```

The repository itself is the template. A cloned app begins with the template's history; replace its `origin` when the user provides the new app repository.

Do not embed a duplicate starter inside this skill.

## Updating the starter

Require an explicit user request. Work in the starter repository, preserve its structural purpose, and do not add app-specific or unstable code. Do not propagate changes automatically into existing apps.
