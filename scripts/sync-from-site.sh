#!/bin/zsh
# Re-copy the shared data/logic files from the website repo so the app and site never drift.
# Usage: scripts/sync-from-site.sh /path/to/divine-devotional-chants
SITE="${1:?path to website repo}"
cd "$(dirname "$0")/.."
for f in i18n panchang vrat vrats-data mantras-data gita; do cp "$SITE/js/$f.js" js/; done
echo "Synced. Bump CACHE in sw.js before deploying."
