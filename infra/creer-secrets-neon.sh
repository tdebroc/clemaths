#!/bin/bash
# Crée le rôle applicatif clemaths_app dans Neon (en SQL : un rôle créé par la console Neon
# hériterait de neon_superuser) et range les deux URL de connexion dans Secret Manager.
# Aucun mot de passe n'est affiché ni écrit sur le disque. À lancer une seule fois (neonctl auth avant).
set -euo pipefail
NEON_PROJET=${NEON_PROJET:-misty-scene-26166976}
G=(--project=clemaths-prod --account="${GCLOUD_ACCOUNT:-thibaut@grooptown.com}")
url() { npx -y neonctl connection-string --project-id "$NEON_PROJET" --role-name clemaths_owner --database-name clemaths "$@" 2>/dev/null; }
PROPRIO=$(url)          # connexion directe : les migrations prennent un verrou de session
POOL=$(url --pooled)    # connexion via le pooler de Neon : pour l'API
MDP=$(openssl rand -hex 24)
printf "create role clemaths_app login password '%s';\n" "$MDP" | psql "$PROPRIO" -v ON_ERROR_STOP=1 -q
APP=$(POOL="$POOL" MDP="$MDP" python3 -c "
import os, urllib.parse as u
p = u.urlsplit(os.environ['POOL']); hote = p.netloc.split('@', 1)[1]
print(u.urlunsplit((p.scheme, 'clemaths_app:' + os.environ['MDP'] + '@' + hote, p.path, p.query, '')), end='')")
creer() { printf %s "$2" | gcloud secrets create "$1" --data-file=- --replication-policy=user-managed --locations=europe-west1 "${G[@]}"; }
creer database-url-app "$APP"
creer database-url-migration "$PROPRIO"
echo "Secrets créés. Relancer infra/bootstrap-gcp.sh pour donner l'accès aux comptes de service."
