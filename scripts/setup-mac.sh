#!/usr/bin/env bash
set -euo pipefail

echo "Bootcamp Setup check"

mkdir -p $HOME/code
echo "folder ready: $HOME/code"

if command -v git > /dev/null; then
  echo "git: found"
  git --version
else
  echo "git: MISSING"
fi

if command -v node > /dev/null; then
  echo "node: found"
  node --version
else
  echo "node: MISSING"
fi

if command -v brew > /dev/null; then
  echo "brew: found"
  brew --version
else
  echo "brew: MISSING"
fi

echo "Setup check finished"

