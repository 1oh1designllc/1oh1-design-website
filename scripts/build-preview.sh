#!/usr/bin/env bash
#
# Build the shareable preview and print exactly which files to publish.
#
# Why this exists: Vite content-hashes its asset filenames, so a build can
# change the CSS hash while the JS hash stays put, or the reverse. Publishing
# a hand-picked list once shipped a preview whose index.html asked for a
# stylesheet that had never been uploaded, and the page rendered with no
# styling at all. The list below is read out of the built index.html rather
# than typed, and the script fails if any referenced file is missing.
#
# Usage:  ./scripts/build-preview.sh

set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
out="$root/dist/preview"

# Clear old hashed assets so stale files cannot be published by accident.
rm -rf "$out/assets"

cd "$root/apps/web"
VITE_PREVIEW=1 npx vite build --base=./ --outDir "$out" >/dev/null
cd "$root"

refs=$(grep -o 'assets/[A-Za-z0-9_.-]*' "$out/index.html" | sort -u)

missing=0
for f in $refs; do
  if [ ! -f "$out/$f" ]; then
    echo "MISSING from build: $f" >&2
    missing=1
  fi
done

orphans=0
for f in "$out"/assets/*; do
  [ -e "$f" ] || continue
  name="assets/$(basename "$f")"
  if ! printf '%s\n' $refs | grep -qx "$name"; then
    echo "ORPHAN not referenced by index.html: $name" >&2
    orphans=1
  fi
done

if [ "$missing" -ne 0 ]; then
  echo "Build is incomplete. Do not publish." >&2
  exit 1
fi
if [ "$orphans" -ne 0 ]; then
  echo "Unreferenced assets present. Do not publish without checking." >&2
  exit 1
fi

echo "Publish exactly these, and remove any other assets/* already on the artifact:"
echo "  index.html"
for f in $refs; do echo "  $f"; done
echo
echo "sha256 (compare against list_files after publishing):"
( cd "$out" && sha256sum index.html $refs )
