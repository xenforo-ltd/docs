#!/usr/bin/env bash
# Deploys build/ as the Worker Preview for a pull request, then lists its URLs
# in the run summary and in a comment on the pull request.
#
# Usage: deploy-preview.sh <pull-request-number> <commit-sha>
# Needs CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID, GH_TOKEN and
# GITHUB_REPOSITORY in the environment, and wrangler installed.
set -euo pipefail

pr="${1:?pull request number required}"
sha="${2:?commit SHA required}"
if [[ ! "$pr" =~ ^[0-9]+$ ]]; then
  echo "::error::Not a pull request number: $pr"
  exit 1
fi
if [[ ! "$sha" =~ ^[0-9a-f]{40}$ ]]; then
  echo "::error::Not a commit SHA: $sha"
  exit 1
fi
name="pr-$pr"

pnpm exec wrangler preview --name "$name" --json | tee preview.json
# List the workers.dev URLs in the output: the Preview URL and the deployment
# URL. The output also has other links, such as the repository's.
# shellcheck disable=SC2016 # JavaScript, not shell, in single quotes
urls=$(node -e 'const t = require("fs").readFileSync("preview.json", "utf8"); for (const u of new Set(t.match(/https:\/\/[^"\s/]+\.workers\.dev\b[^"\s]*/g) ?? [])) console.log(`- ${u}`)')

{
  echo "### Preview \`$name\`"
  echo "$urls"
} >> "$GITHUB_STEP_SUMMARY"

# One comment per pull request, updated on each deploy
body=$(printf 'Preview of %s:\n\n%s\n' "$sha" "$urls")
gh pr comment "$pr" --repo "$GITHUB_REPOSITORY" --body "$body" \
  --edit-last --create-if-none
