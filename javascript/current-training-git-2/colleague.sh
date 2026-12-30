#!/usr/bin/env bash
# colleague.sh : votre collègue pousse son travail sur origin
set -euo pipefail
cd "$(dirname "$0")/.colleague"
git pull -q --rebase origin main
cat >> README.md <<'MD'

## Contribuer

Une branche par fonctionnalité, des messages au format Conventional Commits.
MD
git commit -q -am "docs: add contributing section"
git push -q origin main 2> /dev/null
echo "Sam a poussé : docs: add contributing section"
