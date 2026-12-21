#!/usr/bin/env bash
# Prints resume/resume.html to public/resume.pdf using Google Chrome (headless).
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-}"
if [ -z "$CHROME" ]; then
  for c in \
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
    "$(command -v google-chrome || true)" \
    "$(command -v chromium || true)"; do
    if [ -n "$c" ] && [ -x "$c" ]; then CHROME="$c"; break; fi
  done
fi
[ -n "$CHROME" ] || { echo "Google Chrome not found. Set CHROME=/path/to/chrome" >&2; exit 1; }

"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/public/resume.pdf" "file://$PWD/resume/resume.html" 2>/dev/null
echo "Wrote public/resume.pdf"
