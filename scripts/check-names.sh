#!/usr/bin/env bash
# Fails if a retired working-title name comes back into the repo.
# ("myTechnology…" is a GraphQL field meaning "my technology assets", not the brand, so it's allowed.)
set -euo pipefail
cd "$(dirname "$0")/.."
PATTERN='u[p]time|h[e]lix|m[y]tech|(^|[^A-Za-z0-9+/=])d[x]c'
hits=$(grep -rniIE "$PATTERN" . --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=build --exclude-dir=storybook-static | grep -viE 'mytechnolog' || true)
files=$(find . \( -name node_modules -o -name .git \) -prune -o -print | grep -iE 'u[p]time|h[e]lix|m[y]tech|d[x]c' || true)
# Former product term "gear" (case-sensitive, so words like "knowledgeArticle" are fine).
gear_hits=$(grep -rnIE '(^|[^A-Za-z0-9+/=])[A-Za-z_-]*(gear|Gear|GEAR)' . --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=build --exclude-dir=storybook-static --exclude=check-names.sh || true)
gear_files=$(find . \( -name node_modules -o -name .git \) -prune -o -print | grep -E 'gear|Gear|GEAR' || true)
if [ -n "$gear_hits$gear_files$hits$files" ]; then
  echo "$hits"; echo "$files"; echo "$gear_hits"; echo "$gear_files"
  echo "✗ Retired or former-client names found (see above)." >&2
  exit 1
fi
echo "✓ No retired working-title names."
