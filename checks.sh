#!/usr/bin/env bash
# Checks the changes prepared in next/NUMBER, the expected refusals and the move of the pin:
#   bash checks.sh [refused] [branches] [move]
# In a clean checkout of its own, through the build line. Never merged. It pushes nothing. The logs
# and the summary are in $LOGS.
# The checkouts below take this file away, so it goes on from a copy.
if [ -z "$COPIED" ]; then cp "$0" "${TMPDIR:-/tmp}/checks-copy.sh"; COPIED=1 exec bash "${TMPDIR:-/tmp}/checks-copy.sh" "$@"; fi
LOGS=${LOGS:-/tmp/upstream-checks}; mkdir -p "$LOGS"; S=$LOGS/summary.txt; : > "$S"
export BLOOD_TOOLCHAIN=${BLOOD_TOOLCHAIN:-0.0.22}
[ -z "$(git status --porcelain --untracked-files=no)" ] || { echo "commit what is changed here first"; exit 1; }
[ $# -gt 0 ] || set -- refused branches move
say() { echo "$*" | tee -a "$S"; }
setup() { blood pkg fetch > "$LOGS/fetch.log" 2>&1 || { say "blood pkg fetch failed"; exit 1; }; node oracle/setup.mjs > "$LOGS/setup.log" 2>&1 || { say "oracle/setup.mjs failed"; exit 1; }; }
tested() { # NAME TEXT
	blood test -k "$2" --timeout=600 > "$LOGS/$1.log" 2>&1
	say "$1: $(tail -1 "$LOGS/$1.log")"; grep "^blood failure" "$LOGS/$1.log" | tee -a "$S"
	grep -q "executed=0" "$LOGS/$1.log" && { say "nothing ran: $(head -3 "$LOGS/$1.log")"; exit 1; }
}
git fetch -q origin; say "main $(git rev-parse origin/main)"

for what in "$@"; do case $what in
refused) # Every refused file as the pinned roblox-ts has it, with an empty cache, and Bloodmoon against them.
	git checkout -q -f --detach origin/main; setup
	rm -f oracle/node_modules/.cache/refused.json
	node golden/refresh.mjs $(cd golden/refused && ls *.ts *.tsx 2>/dev/null | sed 's/\.tsx\?$//') > "$LOGS/refresh.log" 2>&1; say "refresh: exit $?"
	git diff > "$LOGS/refused.diff"; say "stale on main: $(git diff --name-only | tr '\n' ' ')"
	tested refused "refused" ;;
branches) # Each prepared change alone, on the main of now.
	for n in 3202 3207 3205 3206 3181 3153 3131 3115 3132 3125 3148; do
		git checkout -q -f --detach "origin/next/$n"
		git rebase -q origin/main > "$LOGS/rebase$n.log" 2>&1 || { git rebase --abort; say "$n: conflicts with main"; continue; }
		setup
		tested "$n" "roblox-ts"; tested "$n-flamework" "Flamework rewrites modules"
		blood check > "$LOGS/$n-check.log" 2>&1; say "$n check: exit $?"
		blood lint > "$LOGS/$n-lint.log" 2>&1; say "$n lint: exit $?"
	done ;;
move) # Moving the pin from start to end in one go, to the commit before it. About half an hour.
	git checkout -q -f --detach origin/main
	node oracle/move.mjs 3.0.0-dev-94e744f > "$LOGS/move.log" 2>&1; say "move: exit $?"
	tail -20 "$LOGS/move.log" | tee -a "$S"
	git checkout -q -f --detach origin/main; node oracle/setup.mjs > /dev/null 2>&1 ;;
esac; done
