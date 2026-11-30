#!/usr/bin/env sh
# Before a commit: package type check and tests, then a full site build in its own folder
# (so a running `npm run dev` is not disturbed). Exits non-zero when anything fails.
set -e
cd "$(dirname "$0")/.."
npm run typecheck -w bragkit --silent
out=$(npm test -w bragkit --silent 2>&1 || true)
echo "$out" | grep -E "Tests " || true
if echo "$out" | grep -q "FAIL"; then echo "$out" | grep -E "FAIL|×"; exit 1; fi
if curl -s -o /dev/null --max-time 2 http://localhost:3000/; then
  # A running `npm run dev` keeps the JavaScript fresh; only the type files need writing.
  (cd packages/bragkit && BK_NO_CLEAN=1 node scripts/tsup.mjs --dts-only > /dev/null 2>&1)
else
  npm run build:pkg --silent > /dev/null
fi
web=$(cd apps/web && BK_DIST_DIR=.next-build npx next build 2>&1 || true)
echo "$web" | grep -E "✓ Generating" || true
if echo "$web" | grep -qE "rror|Failed"; then echo "$web" | grep -E "rror|Failed" | head -20; exit 1; fi
echo "check: ok"
