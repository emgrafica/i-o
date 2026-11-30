#!/usr/bin/env bash
# Copies Unit's built tokens into @i-o/ui until @unit/tokens is published.
# Expects emgrafica/unit cloned next to this repo (../unit), or UNIT_DIR set.
set -euo pipefail
cd "$(dirname "$0")/.."
UNIT_DIR="${UNIT_DIR:-../unit}"
(cd "$UNIT_DIR" && npm run tokens --silent >/dev/null)
rev=$(git -C "$UNIT_DIR" rev-parse --short HEAD)
{ echo "/* Vendored from emgrafica/unit @ $rev (packages/tokens/tokens.css). Do not edit: run scripts/sync-unit-tokens.sh."
  echo "   Replace with the @unit/tokens package once Unit is published. */"
  tail -n +2 "$UNIT_DIR/packages/tokens/tokens.css"; } > packages/ui/src/vendor/unit-tokens.css
echo "✓ Unit tokens @ $rev → packages/ui/src/vendor/unit-tokens.css"
