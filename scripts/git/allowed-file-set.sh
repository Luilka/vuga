#!/bin/sh
# Reads `git diff --name-status -M` output on stdin.
# Exit 0 when the change set respects "one file = one commit" or a documented exception:
#   - a rename or move (with the import updates it requires)
#   - a manifest together with its lockfile
# Exit 1 otherwise.
set -eu

changes="$(cat)"
count="$(printf '%s\n' "$changes" | grep -c . || true)"

if [ "$count" -le 1 ]; then
  exit 0
fi

if printf '%s\n' "$changes" | grep -qE '^R'; then
  exit 0
fi

names="$(printf '%s\n' "$changes" | cut -f2 | sed 's#.*/##' | LC_ALL=C sort | tr '\n' ' ')"
case "$names" in
  "package-lock.json package.json " | "package.json pnpm-lock.yaml " | "package.json yarn.lock " | "bun.lock package.json ")
    exit 0
    ;;
esac

exit 1
