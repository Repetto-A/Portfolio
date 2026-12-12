#!/usr/bin/env bash
# Lighthouse (mobile and desktop) for every variant against a production build.
# Usage: pnpm build && pnpm start, then: bash scripts/variant-lighthouse.sh [baseUrl] [outDir]
set -euo pipefail
BASE="${1:-http://localhost:3000}"
OUT="${2:-.lighthouse}"
CHROME_PATH="${CHROME_PATH:-$(node -e 'import("@playwright/test").then((m) => console.log(m.chromium.executablePath()))')}"
export CHROME_PATH
mkdir -p "$OUT"
for id in v1 v2 v3 v4 v5 v6 v7 v8 v9; do
  for mode in mobile desktop; do
    preset=()
    [ "$mode" = desktop ] && preset=(--preset=desktop)
    pnpm dlx lighthouse@12.6.1 "$BASE/$id" "${preset[@]}" --quiet \
      --chrome-flags="--headless=new --no-sandbox" \
      --output=json --output-path="$OUT/$id-$mode.json" >/dev/null 2>&1
    node -e '
      const r = JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"))
      const s = (k) => Math.round(r.categories[k].score * 100)
      console.log(process.argv[2], process.argv[3], "perf", s("performance"), "a11y", s("accessibility"), "bp", s("best-practices"), "seo", s("seo"))
    ' "$OUT/$id-$mode.json" "$id" "$mode"
  done
done
