#!/usr/bin/env bash
# Build once per base path and publish the portfolio.
#
#   scripts/deploy.sh github vercel          # pick hosts
#   scripts/deploy.sh all                    # github + vercel + netlify
#
# github  : push main; GitHub Actions builds with base /Web-2/ and deploys Pages.
# vercel  : project zishun-web-2 (not Git-connected). Vercel builds it remotely
#           (BASE_PATH=/ npm run build, output dist), so this uploads the source.
# netlify : site zishun-gao, root build. Each production deploy costs ~15 of the
#           free plan's 300 monthly credits, so batch changes into one deploy.
set -euo pipefail
cd "$(dirname "$0")/.."

NETLIFY_SITE_ID="01b98d5c-aef1-4864-a9a7-1e99a4ea5e5b"
VERCEL_PROJECT="zishun-web-2"
VERCEL_SCOPE="steven-jobs-projects2003"

targets=("$@")
[ ${#targets[@]} -eq 0 ] && { echo "usage: $0 github|vercel|netlify|all ..."; exit 1; }
[ "${targets[0]}" = "all" ] && targets=(github vercel netlify)

want() { local t; for t in "${targets[@]}"; do [ "$t" = "$1" ] && return 0; done; return 1; }

if want netlify; then
  echo "== Building with BASE_PATH=/"
  BASE_PATH=/ npm run build
fi

if want vercel; then
  echo "== Vercel ($VERCEL_PROJECT)"
  [ -d .vercel ] || vercel link --yes --project "$VERCEL_PROJECT" --scope "$VERCEL_SCOPE"
  vercel deploy --prod --yes --scope "$VERCEL_SCOPE"
fi

if want netlify; then
  echo "== Netlify (zishun-gao)"
  # Netlify CLI crashes under Node 26; run it with Node 22.
  npx -y -p node@22 node /opt/homebrew/lib/node_modules/netlify-cli/bin/run.js \
    deploy --prod --no-build --dir dist --site "$NETLIFY_SITE_ID"
fi

if want github; then
  echo "== GitHub Pages (push main)"
  git push origin main
fi
