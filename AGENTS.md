# Clemaths : contexte pour les agents (ChatGPT/Codex, Claude, Cursor…)

Lis ce fichier en entier avant toute modification. Il décrit le produit, les règles validées par l'équipe et la façon de travailler. Le `README.md` complète la partie technique.

## Le produit

Clemaths (https://clemaths.fr) est une appli web gamifiée qui aide les **parents** à revoir les maths de l'école pour **aider leur enfant** : 1re et 2e année du collège-lycée d'origine, en numération et en géométrie et mesures.

- **Public** : adultes français. Ton chaleureux, simple, vouvoiement pour le parent.
- **Éditeur** : GROOPTOWN SAS, qui détient les droits du contenu pédagogique, créé par l'équipe.
- **Langue** : français partout, accents compris, dans l'interface, les commentaires et les messages de commit.

Identité :
- Le nom s'écrit **Clemaths**, sans accent, avec un s. Le logo est une clé.
- La progression se fait par ceintures de judo, avec une mascotte.
- Le style doit rester **éloigné de Duolingo** : pas de chemin sinueux à ronds 3D, pas de flamme, pas de « XP » affiché.
- **Aucune référence à Haïti** : on utilise des euros, des prénoms et des lieux français.

## Règles pédagogiques validées (ne pas changer sans accord)

Ces règles ont été décidées par l'équipe, en partie par le conseil d'administration.

**Accès au contenu**
- Diffusion progressive validée : seul Initiation – Numération est ouvert au public ; les autres parcours présentent uniquement les thèmes avec le message de relecture. La constante `PUBLIC_TRACKS` permet d’ouvrir un parcours après validation. Les comptes autorisés par l’API de relecture accèdent à tous les parcours. Dans un parcours ouvert, toutes les périodes restent accessibles.

**Cours**
- Le cours est fait de fiches courtes. Presque chaque fiche porte une question de vérification.
- Toute question de vérification doit tester la compréhension de la notion sur un **exemple différent** de ceux expliqués dans la fiche : changer les nombres, la figure ou la situation, et ne pas donner directement la réponse dans le cours.
- Une question de cours ratée doit être refaite. La réponse ne s'affiche qu'au deuxième échec.
- La dernière fiche, « Avec votre enfant », donne des idées pour la maison.
- Chaque niveau a des conseils aux parents : `pp` contient les phrases qui aident et les pièges à surveiller.
- Les conseils aux parents sont au cœur du produit : ne pas les retirer.

**Atelier**
- Il ne s'ouvre **qu'après le cours**.
- Il se réussit à **85 %** de bonnes réponses au minimum (`PASS_AT`).

**Bilan partiel**
- Le parent coche **au moins 2 notions** (`PART_MIN`) d'une période.
- Les questions portent seulement sur ces notions, de 12 à 20 questions.
- Il se réussit à **85 %** de bonnes réponses (`PASS_B`). C'est un entraînement : il ne valide pas la période.

**Bilan final**
- Il pose **toutes** les questions de bilan de la période, au moins 30 (`BILAN_N` pour les périodes 1 à 3, dont les questions sont générées).
- Il se valide à **85 %** (`PASS_B`).
- Il ne s'ouvre que quand **tous les cours de la période sont terminés et tous les ateliers sont réussis**.
- Une question ratée revient plus tard dans le même bilan, selon la méthode Leitner.

**Questions**
- Ce sont toujours des **phrases complètes avec un verbe**, terminées par « ? », « . » ou « : ».
- Un exemple d'opération montre toujours son résultat.
- Une question de bilan n'est **jamais identique** à une question de cours ou d'atelier.
- Aucun exemple résolu du cours ne doit être repris tel quel dans une question de fiche, un atelier ou un bilan, y compris les éléments à classer, à associer, à ordonner et les figures. Changer les données ou le contexte et recalculer la réponse.
- Un signe égal doit toujours avoir un membre de gauche et un membre de droite, y compris après un retour à la ligne : ne jamais commencer une ligne par « = ».
- Pas de virgule juste après un nombre décimal dans une phrase : ça crée une confusion.

**Points, ceintures et fonctions**
- Les points et les ceintures se comptent **par année**.
- Les fonctions se débloquent avec les ceintures : défi du jour et dojo à la jaune, coffre et trophées à l'orange, chrono à la noire.
- L'accueil doit rester épuré.

**Comptes**
- On découvre l'appli sans compte.
- Après **2 questions répondues** (`SIGNQ`, cours ou exercices), un compte gratuit est obligatoire pour passer à la suivante. L'e-mail (lien de connexion, sans mot de passe) est proposé en premier, Google ensuite. Après la connexion, on reprend **à la question suivante** de la même activité, même si le lien e-mail s'ouvre dans un autre onglet (`acGate`, `acResume`, clé locale `cm-reprise`).
- Le mode test (`#admin` ou bouton d’activation) est réservé aux comptes dont le serveur confirme le droit de relecture ; sur localhost uniquement, `#admin` reste un raccourci de développement. Une valeur sauvegardée dans le navigateur ne suffit pas pour obtenir cet accès. Le tableau d’administration garde ses propres autorisations. Le contenu est assemblé dans une application statique publique : cette restriction concerne l’interface et ne constitue pas un système de confidentialité du code source.

**Erreurs dans les supports d'origine**
- Toute erreur trouvée dans les supports d'origine (calcul faux, corrigé incohérent…) est corrigée dans le contenu.
- Elle est notée dans `contenu/erreurs-supports-originaux.md`.

## Où est quoi

| Chemin | Contenu |
|---|---|
| `web/index.html` | **Toute l'appli** en un seul fichier (HTML, CSS et JS d'environ 1,5 Mo) : interface, logique, contenu des périodes 1 à 3, module de compte. |
| `web/sw.js`, `web/manifest.webmanifest`, `web/icons/` | L'appli installable (PWA). Augmenter `CACHE` dans `sw.js` quand on change le comportement hors ligne. |
| `contenu/periodes/<clé>.js` | Les 13 autres périodes : `y1n4`, `y1g1`…`y1g4`, `y2n1`…`y2n4`, `y2g1`…`y2g4` (y = année, n = numération, g = géométrie). |
| `contenu/BRIEF.md` | **Le guide de rédaction d'une période** : format, classes HTML, types d'exercices, règles. |
| `contenu/validate.js`, `contenu/assembler.sh`, `contenu/preview.js` | Validation, injection dans `web/index.html`, aperçu. |
| `api/` | API Fastify/TypeScript (Cloud Run) : sauvegarde de la progression, historique, export et suppression (RGPD). |
| `db/migrations/` | Schéma PostgreSQL (Neon), en migrations numérotées. |
| `infra/` | Mise en place unique de Google Cloud. Inutile pour modifier le contenu ou l'appli. |
| `.github/workflows/ci-cd.yml` | La CI : vérifications sur chaque pull request, puis déploiement en production à chaque push sur `main`. |

## Modifier le contenu des cours (cas le plus fréquent)

### Périodes 4 et suivantes (fichiers dans `contenu/periodes/`)

1. Modifie `contenu/periodes/<clé>.js`, en suivant `contenu/BRIEF.md`. Chaque question de `bilan` doit avoir `l:'<id du niveau>'`. Il faut au moins max(32, 5 × nombre de niveaux) questions de bilan, et au moins 5 par niveau.
2. Lance `node contenu/validate.js <clé>` jusqu'à obtenir `OK`.
3. Lance `sh contenu/assembler.sh`. Cette commande réinjecte toutes les périodes dans `web/index.html`, entre les marqueurs `@@PERIODS-START@@` et `@@PERIODS-END@@`.
4. Ne modifie **jamais à la main** le texte entre ces marqueurs dans `web/index.html`. La CI échoue si `web/index.html` n'est pas à jour avec `contenu/periodes`.

### Périodes 1 à 3 (1re année, numération)

Elles sont directement dans `web/index.html` :
- les niveaux sont dans les tableaux `L` (L1–L5), `L2` (M1–M5) et `L3` (N1–N6) ; le chapitre Multiples et diviseurs (`y1n4-1`, conservé dans son fichier source pour garder son identifiant) est rattaché à la période 3 après les six chapitres d'opérations. La période 4 est réservée aux problèmes. Les questions de bilan de ce chapitre sont transférées au bilan de période 3, avec des générateurs pour les bilans partiels.
- les notions sont dans `SKILLS`, `SKILLS2` et `SKILLS3`, et leur rattachement aux niveaux dans `SKMAP` ;
- les conseils aux parents sont dans `PP` ;
- leurs bilans sont **générés** : `GEN` contient les générateurs, `PG` les associe à chaque période, et `GL` rattache chaque générateur à un niveau pour les bilans partiels.

Les identifiants de niveaux et de bilans (`L1`, `y2n1-3`, `B-y2n1`…) sont enregistrés dans la progression des utilisateurs : **ne les renomme jamais**.

## Modifier l'appli (`web/index.html`)

- Le JavaScript est un seul bloc `<script>`. Les constantes de règles sont groupées près de `const PASS=` : `PASS_AT`, `PASS_B`, `BILAN_N`, `PART_MIN`. `FREE` est dans le module de compte.
- **Module de compte** : il commence au commentaire `/* ---------- compte`. L'état local du compte est dans la variable `CPT`. Le nom `AC` est déjà pris par le son (AudioContext) : ne le réutilise pas. `save()` marque la progression « à synchroniser ».
- **Mise à jour des applis installées** : au déploiement, la CI remplace `@@VERSION@@` (constante `APP_V`) par le numéro du commit et écrit `web/version.json`. L'appli compare les deux et se recharge seule à l'accueil. Ne supprime pas `@@VERSION@@`. `APP_VERSION` (1.1.0…) n'est que le numéro affiché en bas de l'accueil.
- **Vérification de syntaxe** :
  ```
  python3 -c "import re;h=open('web/index.html',encoding='utf-8').read();open('/tmp/app.js','w').write('\n'.join(re.findall(r'<script>(.*?)</script>',h,re.S)))" && node --check /tmp/app.js
  ```
- **Essai en local** : lance `cd web && python3 -m http.server 8765`, puis ouvre http://localhost:8765/#admin. La connexion et la sauvegarde en ligne ne marchent que sur clemaths.fr.

## API et base de données

- Une migration appliquée n'est **jamais modifiée**. Pour changer la base, ajoute `db/migrations/NNN_nom.sql`.
- L'API se connecte avec un rôle limité (`clemaths_app`). Une nouvelle table doit donc recevoir ses droits dans sa migration (voir `001`).
- Tests : `cd api && npm ci && npm run db:test && npm test`. Il faut Docker. La CI les lance de toute façon.

## Façon de travailler

- On pousse **directement sur `main`** : chaque push part **en production** sur clemaths.fr en 2 à 3 minutes. La CI vérifie d'abord (tests de l'API, validation des 13 périodes, `web/index.html` à jour, syntaxe JavaScript) et ne déploie rien si une vérification échoue.
- Avant de pousser, vérifie donc toi-même : `node contenu/validate.js <clé>` pour chaque période touchée, `sh contenu/assembler.sh`, puis la syntaxe JavaScript (voir plus haut).
- Recalcule chaque bonne réponse que tu écris ou modifies.
- Messages de commit en français, qui décrivent ce qui change et pourquoi.
- Ne commite **aucun secret** : mots de passe, URL de base de données, clés de service. La clé API Firebase présente dans `web/index.html` est publique par nature.
- Si une demande contredit une règle validée ci-dessus, signale-le avant de modifier.
- À la fin, résume ce qui a changé et ce que tu as vérifié.
