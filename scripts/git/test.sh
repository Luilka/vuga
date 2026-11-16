#!/bin/sh
# Tests for check-commits.sh and allowed-file-set.sh. Run: sh scripts/git/test.sh
set -u

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
CHECK="$ROOT/scripts/git/check-commits.sh"
failures=0
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

new_repo() {
  rm -rf "$tmp/repo" && mkdir "$tmp/repo" && cd "$tmp/repo"
  git init -q -b main . && git config user.email test@example.com && git config user.name tester
  echo base > base.txt && git add base.txt && git commit -q -m "chore: base"
  BASE="$(git rev-parse HEAD)"
}

commit_file() { # path message
  mkdir -p "$(dirname "$1")" && date +%s%N >> "$1" && git add -- "$1" && git commit -q -m "$2"
}

expect() { # name expected_exit
  name="$1"; expected="$2"
  sh "$CHECK" "$BASE" HEAD >/dev/null 2>&1
  actual=$?
  if [ "$actual" -eq "$expected" ]; then echo "ok   $name"; else echo "FAIL $name (exit $actual, expected $expected)"; failures=$((failures + 1)); fi
}

new_repo; commit_file a.ts "feat(core): add a"
expect "accepts one file with a valid message" 0

new_repo; echo 1 > a.ts; echo 2 > b.ts; git add a.ts b.ts; git commit -q -m "feat: add two files"
expect "rejects a commit with two files" 1

new_repo; commit_file a.ts "feat: add a"; git mv a.ts a2.ts; echo import >> b.ts; git add -A; git commit -q -m "refactor: move a"
expect "accepts a rename with its import update" 0

new_repo; echo '{}' > package.json; echo '{}' > pnpm-lock.yaml; git add package.json pnpm-lock.yaml; git commit -q -m "chore: add dependencies"
expect "accepts a manifest with its lockfile" 0

new_repo; commit_file a.ts "update stuff"
expect "rejects a message that is not Conventional Commits" 1

new_repo; commit_file a.ts "feat: this subject is far too long because it keeps going and going well past the limit"
expect "rejects a subject longer than 72 characters" 1

new_repo; echo 1 > a.ts; git add a.ts; git commit -q -m "feat: add a" -m "Co-Authored-By: Claude <noreply@anthropic.com>"
expect "rejects an AI co-author trailer" 1

new_repo; echo 1 > a.ts; git add a.ts; git commit -q -m "feat: add a" -m "Generated with some tool"
expect "rejects a generated-with line" 1

new_repo; echo 1 > a.ts; git add a.ts; git commit -q -m "feat: add a" -m "Co-authored-by: Jane Doe <jane@example.com>"
expect "accepts a human co-author" 0

new_repo; commit_file a.ts "test: add a test"; commit_file b.ts "feat: add b"; commit_file c.ts "fix: fix c"
expect "accepts several valid commits" 0

echo
if [ "$failures" -eq 0 ]; then echo "all tests passed"; else echo "$failures test(s) failed"; exit 1; fi
