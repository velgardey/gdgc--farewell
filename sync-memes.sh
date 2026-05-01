#!/bin/bash
# Sync memes from /memes to /src/assets/memes
# Run this after adding new memes to the memes/ folder
rsync -av --delete "$(dirname "$0")/memes/" "$(dirname "$0")/src/assets/memes/"
echo ""
echo "✅ Memes synced! Vite will auto-reload."
