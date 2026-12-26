#!/bin/sh
# PostgreSQL jetable pour les tests (même version majeure que Neon : 18), avec le rôle applicatif.
set -e
NOM=clemaths-pg-test
docker rm -f "$NOM" >/dev/null 2>&1 || true
docker run -d --name "$NOM" -e POSTGRES_PASSWORD=proprio -e POSTGRES_USER=proprio -e POSTGRES_DB=clemaths \
  -p 54329:5432 postgres:18-alpine >/dev/null
until docker exec "$NOM" pg_isready -U proprio -d clemaths >/dev/null 2>&1; do sleep 0.5; done
sleep 1
docker exec "$NOM" psql -q -U proprio -d clemaths -c "create role clemaths_app login password 'app'"
echo "PostgreSQL de test prêt sur le port 54329"
echo "  export TEST_MIGRATION_DATABASE_URL=postgres://proprio:proprio@localhost:54329/clemaths"
echo "  export TEST_DATABASE_URL=postgres://clemaths_app:app@localhost:54329/clemaths"
