#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 2 ]]; then
  echo "Usage: clone-starter.sh <repository-url> <target-directory>" >&2
  exit 2
fi

repository_url="$1"
target_directory="$2"

if [[ -e "$target_directory" ]]; then
  echo "Target already exists: $target_directory" >&2
  exit 1
fi

git clone "$repository_url" "$target_directory"
npm install --prefix "$target_directory"

echo "Starter cloned to $target_directory"
