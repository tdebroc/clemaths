#!/bin/sh
# Mise en place unique (et rejouable) du projet Google Cloud clemaths-prod.
# Ce que la CI ne fait pas elle-même : services, dépôt d'images, comptes de service, droits,
# fédération d'identité GitHub (aucune clé JSON : GitHub échange un jeton OIDC à chaque déploiement).
# Les secrets database-url-* sont créés à part (voir README), sans jamais passer par un fichier.
set -eu
PROJET=clemaths-prod
NUM=946201774031
REGION=europe-west1
DEPOT_GITHUB=tdebroc/clemaths
COMPTE=${GCLOUD_ACCOUNT:-thibaut@grooptown.com}
G="--project=$PROJET --account=$COMPTE"
SA_API=clemaths-api@$PROJET.iam.gserviceaccount.com
SA_MIG=clemaths-migrate@$PROJET.iam.gserviceaccount.com
SA_CI=github-deployer@$PROJET.iam.gserviceaccount.com
existe() { "$@" >/dev/null 2>&1; }

gcloud services enable run.googleapis.com artifactregistry.googleapis.com secretmanager.googleapis.com \
  iamcredentials.googleapis.com sts.googleapis.com firebasehosting.googleapis.com identitytoolkit.googleapis.com \
  billingbudgets.googleapis.com $G

existe gcloud artifacts repositories describe clemaths --location=$REGION $G ||
  gcloud artifacts repositories create clemaths --repository-format=docker --location=$REGION \
    --description="Images de l'API Clemaths" $G
# On ne garde que les 10 dernières images.
NETTOYAGE=$(mktemp)
cat > "$NETTOYAGE" <<'J'
[{"name":"garder-10","action":{"type":"Keep"},"mostRecentVersions":{"keepCount":10}},
 {"name":"supprimer-vieilles","action":{"type":"Delete"},"condition":{"olderThan":"2592000s"}}]
J
gcloud artifacts repositories set-cleanup-policies clemaths --location=$REGION \
  --policy="$NETTOYAGE" --no-dry-run $G >/dev/null
rm -f "$NETTOYAGE"

for sa in "clemaths-api:API Clemaths (Cloud Run)" "clemaths-migrate:Migrations de la base Clemaths" "github-deployer:Déploiement depuis GitHub Actions"; do
  id=${sa%%:*}
  existe gcloud iam service-accounts describe $id@$PROJET.iam.gserviceaccount.com $G ||
    gcloud iam service-accounts create $id --display-name="${sa#*:}" $G
done

lier() { gcloud projects add-iam-policy-binding $PROJET --member="serviceAccount:$1" --role="$2" --condition=None --account=$COMPTE --format=none; }
# L'API supprime les comptes Firebase (droit à l'effacement).
lier $SA_API roles/firebaseauth.admin
# La CI : déployer Cloud Run et Firebase Hosting, pousser les images.
lier $SA_CI roles/run.admin
lier $SA_CI roles/firebasehosting.admin
lier $SA_CI roles/serviceusage.serviceUsageConsumer
gcloud artifacts repositories add-iam-policy-binding clemaths --location=$REGION \
  --member="serviceAccount:$SA_CI" --role=roles/artifactregistry.writer $G --format=none
for sa in $SA_API $SA_MIG; do
  gcloud iam service-accounts add-iam-policy-binding $sa --member="serviceAccount:$SA_CI" \
    --role=roles/iam.serviceAccountUser $G --format=none
done

# Chaque compte de service ne lit que son propre secret.
for paire in "database-url-app:$SA_API" "database-url-migration:$SA_MIG"; do
  s=${paire%%:*}
  if existe gcloud secrets describe $s $G; then
    gcloud secrets add-iam-policy-binding $s --member="serviceAccount:${paire#*:}" \
      --role=roles/secretmanager.secretAccessor $G --format=none
  else
    echo "Secret $s absent : à créer (voir README), puis relancer ce script."
  fi
done

# Fédération d'identité : seul le dépôt GitHub tdebroc/clemaths, sur la branche main, peut déployer.
existe gcloud iam workload-identity-pools describe github --location=global $G ||
  gcloud iam workload-identity-pools create github --location=global --display-name="GitHub Actions" $G
existe gcloud iam workload-identity-pools providers describe github-clemaths --workload-identity-pool=github --location=global $G ||
  gcloud iam workload-identity-pools providers create-oidc github-clemaths --workload-identity-pool=github \
    --location=global --issuer-uri=https://token.actions.githubusercontent.com \
    --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository,attribute.ref=assertion.ref" \
    --attribute-condition="assertion.repository == '$DEPOT_GITHUB' && assertion.ref == 'refs/heads/main'" $G
gcloud iam service-accounts add-iam-policy-binding $SA_CI --role=roles/iam.workloadIdentityUser \
  --member="principalSet://iam.googleapis.com/projects/$NUM/locations/global/workloadIdentityPools/github/attribute.repository/$DEPOT_GITHUB" \
  $G --format=none

echo "Projet $PROJET prêt."
