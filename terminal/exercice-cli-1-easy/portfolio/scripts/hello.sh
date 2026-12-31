#!/usr/bin/env bash
set -euo pipefail
echo "Bonjour depuis $(basename "$PWD")"
echo "Nombre de fichiers : $(find . -type f | wc -l)"
