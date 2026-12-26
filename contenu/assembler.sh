#!/bin/sh
# Valide chaque période, puis injecte toutes les périodes (ordre du fichier ORDRE) dans web/index.html.
#   sh contenu/assembler.sh           → met à jour web/index.html
#   sh contenu/assembler.sh --verifier → échoue si web/index.html n'est pas à jour (utilisé par la CI)
set -eu
ICI=$(cd "$(dirname "$0")" && pwd)
PAGE="$ICI/../web/index.html"
CLES=$(cat "$ICI/ORDRE")
for k in $CLES; do node "$ICI/validate.js" "$k" >/dev/null || { node "$ICI/validate.js" "$k"; exit 1; }; done
FICHIERS=""; for k in $CLES; do FICHIERS="$FICHIERS $ICI/periodes/$k.js"; done
if [ "${1:-}" = "--verifier" ]; then
  TMP=$(mktemp)
  # shellcheck disable=SC2086
  python3 "$ICI/assemble.py" "$PAGE" "$TMP" $FICHIERS >/dev/null
  if cmp -s "$TMP" "$PAGE"; then echo "web/index.html est à jour avec contenu/periodes"; rm -f "$TMP"
  else echo "web/index.html n'est pas à jour : lancez sh contenu/assembler.sh"; rm -f "$TMP"; exit 1; fi
else
  # shellcheck disable=SC2086
  python3 "$ICI/assemble.py" "$PAGE" "$PAGE" $FICHIERS
fi
