#!/usr/bin/env sh
# Before a commit: package type check and tests, then a full site build in its own folder
# (so a running `npm run dev` is not disturbed).
set -e
cd "$(dirname "$0")/.."
npm run typecheck -w bragkit --silent
npm test -w bragkit --silent 2>&1 | grep -E "Tests|FAIL" || true
# A running `npm run dev` keeps dist fresh; rebuilding under its watcher would crash it.
if curl -s -o /dev/null --max-time 2 http://localhost:3000/; then sleep 3; else npm run build:pkg --silent > /dev/null; fi
cd apps/web && BK_DIST_DIR=.next-build npx next build 2>&1 | grep -E "rror|✓ Generating|Failed" || true
