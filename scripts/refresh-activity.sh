#!/usr/bin/env bash
# Refreshes the activity page with GitLab, which GitHub Actions cannot reach (local clones and
# a server behind a VPN), and pushes the data to main. Runs weekly on the home server from a
# systemd user timer (scripts/systemd/, see docs/OPERATIONS.md).
set -euo pipefail
cd "$(dirname "$0")/.."

checkout=$PWD
data=src/content/activity.json
# A worktree of main, so the branch and edits in the checkout do not matter. It sits beside the
# checkout because the collector looks for the clones in ../.
worktree=$(dirname "$checkout")/.portfolio-activity

# The collector reads every branch of the work clones, so bring their remote branches up to date.
for repo in ../IGT-systems/*/*/; do
  [ -d "$repo.git" ] || continue
  git -C "$repo" fetch --quiet --all --prune || echo "Fetch failed: $repo"
done

git fetch --quiet origin main
cleanup() { git -C "$checkout" worktree remove --force "$worktree" 2>/dev/null || true; }
trap cleanup EXIT
cleanup # Left behind when the last run was killed.
git worktree add --quiet --detach "$worktree" origin/main
cd "$worktree"

# The collector has no dependencies, so the worktree needs no install.
node --env-file-if-exists="$checkout/.env.local" scripts/activity.mts

git diff --quiet -- "$data" && { echo "No new activity."; exit 0; }
git commit --quiet -m "Refresh activity data" -- "$data"
git push --quiet origin HEAD:main
echo "Pushed refreshed activity data."
