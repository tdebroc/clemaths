# Clemaths

> Agents (ChatGPT/Codex, Claude, Cursor…) : lire d'abord [`AGENTS.md`](AGENTS.md).

Clemaths est l'appli qui aide les parents à accompagner leurs enfants en maths. Elle propose des cours, des ateliers et des bilans pour la 1re et la 2e année, en numération comme en géométrie et mesures. On progresse en gagnant des ceintures de judo.

Adresse : https://clemaths.fr

## Organisation du dépôt

| Dossier | Contenu |
|---|---|
| `web/` | L'appli : une seule page, installable sur téléphone (PWA), servie par Firebase Hosting. |
| `contenu/` | Les cours de chaque période (`periodes/*.js`), leurs outils de validation et d'assemblage, et le relevé des erreurs trouvées dans les supports d'origine. |
| `api/` | L'API de sauvegarde de la progression (Node 22, Fastify, TypeScript), déployée sur Cloud Run. |
| `db/migrations/` | Le schéma PostgreSQL, en migrations SQL numérotées. |
| `infra/` | La mise en place, une seule fois, du projet Google Cloud. |
| `.github/workflows/` | La CI/CD : vérifications sur chaque pull request, déploiement complet à chaque push sur `main`. |

## Architecture

```
            clemaths.fr (Firebase Hosting, CDN, HTTPS)
             ├── /            → web/ (l'appli)
             ├── /__/auth/*   → connexion Firebase (Google, lien e-mail)
             └── /api/*       → Cloud Run « clemaths-api » (europe-west1)
                                   ├── vérifie le jeton Firebase du parent
                                   └── PostgreSQL Neon (s'endort sans trafic)
```

Le site et l'API sont servis depuis la même adresse : il n'y a donc pas de CORS à gérer, et la connexion fonctionne aussi sur Safari.

Sans visiteur, l'ensemble ne coûte rien. Une alerte budget prévient à 50 %, 90 % et 100 % de 10 € par mois.

## Comptes

1. **Sans compte**, on peut découvrir l'appli. La progression est alors gardée dans le navigateur, et des incitations douces proposent de la sauvegarder.
2. **Après 3 niveaux réussis**, il faut un compte, gratuit, pour commencer une nouvelle activité. Le seuil se règle avec la constante `FREE` dans `web/index.html`, et le mode `#admin` lève le blocage.
3. **Connexion** : avec Google, ou par lien e-mail sans mot de passe (Firebase Authentication). Firebase n'est chargé que lorsqu'on en a besoin.
4. **Synchronisation** : à la fin de chaque activité, et quand l'appli passe en arrière-plan.
   - L'état est envoyé avec un verrou optimiste.
   - En cas de conflit entre deux appareils, on fusionne en gardant le meilleur de chacun.
   - Les réglages propres à l'appareil (son, mode test, année affichée) restent locaux.
   - Les activités terminées et leurs réponses partent par lots, dans `tentatives` et `reponses`.
5. **Mon compte** : télécharger ses données, se déconnecter (l'appareil est alors remis à zéro), supprimer son compte (effacement immédiat, sur le serveur et sur l'appareil).
6. **Ancienne adresse** : `tdebroc.github.io/clefmath` redirige vers clemaths.fr en emportant la progression dans le lien (`#import=`), sans jamais la faire passer par un serveur.

## Base de données

```
parents ─┬─< profils ─┬── etats_jeu         état complet du jeu (jsonb), version = verrou optimiste
         │            └─< tentatives ──< reponses
types_activite ──< tentatives             référentiel : cours, atelier, bilan, dojo…
```

Les données à analyser en SQL sont rangées dans des tables normalisées : `tentatives` et `reponses`. L'état du jeu, qui change souvent (badges, coffre, réglages), est stocké dans `etats_jeu.etat`.

Trois règles encadrent la base :

- **Deux rôles PostgreSQL.** Le propriétaire n'est utilisé que pour les migrations. L'API se connecte avec `clemaths_app`, qui lit et écrit les données mais ne peut toucher ni au schéma, ni au référentiel, ni à l'historique.
- **Effacement en cascade.** Supprimer un parent supprime toutes ses données (droit à l'effacement du RGPD). La route `GET /api/v1/moi/export` fournit l'export complet de ces données.
- **Migrations figées.** Une migration (`NNN_nom.sql`) n'est jamais modifiée après avoir été appliquée. Pour corriger, on en écrit une nouvelle.

## API (`/api`)

Chaque route `/api/v1` attend `Authorization: Bearer <jeton Firebase>`. Les comptes anonymes sont refusés. Un parent n'a accès qu'à ses propres profils : pour ceux des autres, l'API répond 404.

| Route | Effet |
|---|---|
| `GET /api/v1/moi` | Renvoie le parent, ses profils et l'état de chacun. À la première venue, elle crée le parent et un profil « Moi ». |
| `POST /api/v1/profils` | Ajoute un profil, dans la limite de 10 profils. |
| `DELETE /api/v1/profils/:id` | Supprime un profil, à condition qu'il en reste au moins un. |
| `PUT /api/v1/profils/:id/etat` | Enregistre `{version, etat}`. Si la version n'est pas la dernière, l'API répond 409 avec l'état du serveur. |
| `POST /api/v1/profils/:id/tentatives` | Enregistre jusqu'à 50 activités terminées en un envoi. Grâce au `client_id`, un lot renvoyé n'est compté qu'une fois. |
| `GET /api/v1/moi/export` · `DELETE /api/v1/moi` | Exporte les données du parent, ou supprime son compte (dans la base, puis dans Firebase). |
| `GET /api/healthz` | Indique que l'API répond. |

## Administration (lecture seule)

L’espace `/admin` permet de consulter les comptes inscrits, leurs dates de visite ou synchronisation, les activités enregistrées et les validations sauvegardées par parcours (Initiation et Approfondissement). Les chiffres additionnent les profils d'un compte ; les réponses individuelles et les noms de profil ne sont pas transmis.

Connexion Google dans une session séparée en mémoire. La route `GET /api/v1/admin/tableau?page=1` exige un jeton Firebase non révoqué, une adresse vérifiée et une empreinte autorisée définie côté serveur (`api/src/admin.ts`). La page est exclue du cache hors ligne ; aucune donnée d'administration n'est enregistrée localement. Le mode de test pédagogique `#admin` reste distinct et ne donne aucun droit sur cette API.

## Travailler en local

```sh
# API : PostgreSQL 17 jetable dans Docker, puis 20 tests de bout en bout
cd api && npm ci && npm run db:test && npm test

# Contenu : valider une période, prévisualiser ses fiches, réassembler l'appli
node contenu/validate.js y2n1
node contenu/preview.js y2n1 > /tmp/apercu.html
sh contenu/assembler.sh            # injecte contenu/periodes/*.js dans web/index.html

# Appli : ouvrir web/index.html dans le navigateur (ajouter #admin pour tout déverrouiller)
```

## Déploiement

Chaque push sur `main` déclenche la chaîne suivante :

1. Les vérifications : tests de l'API sur PostgreSQL, validation du contenu, contrôle que `web/index.html` est bien à jour, syntaxe JavaScript.
2. L'image Docker de l'API, envoyée sur Artifact Registry.
3. Le job Cloud Run `clemaths-migrate`, qui applique les migrations.
4. Le service Cloud Run `clemaths-api`.
5. Firebase Hosting.
6. Une vérification en ligne.

GitHub s'authentifie auprès de Google Cloud par fédération d'identité, sans clé stockée. Seule la branche `main` de `tdebroc/clemaths` peut déployer.

### Mise en place (une seule fois)

1. Lancer `sh infra/bootstrap-gcp.sh`. Il crée les services, le dépôt d'images, les comptes de service, les droits et la fédération GitHub.
2. Lancer `bash infra/creer-secrets-neon.sh`, après `npx neonctl auth`. Le script crée en SQL le rôle `clemaths_app`, sans les droits d'administration qu'aurait un rôle créé dans la console Neon. Il range ensuite les deux URL de connexion dans Secret Manager, sans jamais afficher ni écrire de mot de passe. Base : projet Neon `misty-scene-26166976`, à Francfort, sous PostgreSQL 18.
3. Relancer `sh infra/bootstrap-gcp.sh` pour donner à chaque compte de service l'accès à son secret.
