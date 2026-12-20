#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
target="${1:-$root}"
mkdir -p "$target"
for base in .agents/skills .claude/skills; do
  destination="$target/$base/make-film"
  mkdir -p "$destination"
  if [[ -e "$destination/SKILL.md" ]]; then
    if cmp -s "$root/skills/make-film/SKILL.md" "$destination/SKILL.md"; then
      printf 'Already installed in %s\n' "$destination"
    else
      printf 'Existing custom skill preserved in %s\n' "$destination" >&2
      exit 1
    fi
  else
    cp "$root/skills/make-film/SKILL.md" "$destination/SKILL.md"
    printf 'Installed in %s\n' "$destination"
  fi
done
