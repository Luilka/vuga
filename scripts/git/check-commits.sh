#!/bin/sh
# Usage: check-commits.sh BASE HEAD
# Checks every commit in BASE..HEAD: Conventional Commits subject (72 characters max),
# no AI attribution, one file per commit (see allowed-file-set.sh).
set -eu

if [ "$#" -ne 2 ]; then
  echo "usage: check-commits.sh BASE HEAD" >&2
  exit 2
fi

base="$1"
head="$2"
here="$(cd "$(dirname "$0")" && pwd)"
subject_pattern='^(feat|fix|docs|refactor|test|chore)(\([a-z0-9-]+\))?!?: .+'
failures=0

fail() {
  echo "commit $1: $2" >&2
  failures=$((failures + 1))
}

for commit in $(git rev-list --reverse "$base..$head"); do
  short="$(git rev-parse --short "$commit")"
  subject="$(git log -1 --format=%s "$commit")"

  if ! printf '%s\n' "$subject" | grep -qE "$subject_pattern"; then
    fail "$short" "subject is not Conventional Commits: $subject"
  fi

  if [ "${#subject}" -gt 72 ]; then
    fail "$short" "subject is longer than 72 characters"
  fi

  if git log -1 --format=%B "$commit" | grep -qiE -f "$here/ai-attribution-patterns.txt"; then
    fail "$short" "contains AI attribution"
  fi

  if ! git diff-tree --root --no-commit-id --name-status -M -r "$commit" | sh "$here/allowed-file-set.sh"; then
    fail "$short" "touches more than one file (see CONTRIBUTING.md)"
  fi
done

if [ "$failures" -gt 0 ]; then
  exit 1
fi
