#!/usr/bin/env bash
set -euo pipefail

if ./scripts/setup-mac.sh > /dev/null && ./scripts/setup-mac.sh > /dev/null && [ -d "$HOME/code" ]; then
  echo "PASS"
else
  echo "FAIL"
  exit 1
fi
