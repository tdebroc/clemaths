# Rédiger une période de Clemaths

Clemaths est une appli web gamifiée qui aide les **parents** (adultes, public français) à revoir les maths de l'école pour **aider leur enfant**. Chaque niveau se compose d'un **cours** en fiches courtes, chacune avec une question de vérification, puis d'un **atelier** d'exercices (ouvert après le cours, réussi à partir de 85 % de bonnes réponses). Chaque période se termine par des **bilans partiels** (au moins 2 notions choisies, 85 % pour réussir) et un **bilan final** (au moins 30 questions sur toutes les notions, 85 % pour valider, seulement après tous les cours terminés et tous les ateliers réussis).

Tu rédiges **une période** à partir des supports d'origine, déjà convertis en texte. Tu écris un seul fichier, `contenu/periodes/<clé>.js`, qui doit passer le validateur.

Dossier de travail : `contenu/` (à la racine du dépôt).

## Ce qu'il faut lire d'abord
- Les supports d'origine (cours Word, diaporamas, ateliers, corrigés) ne sont pas dans le dépôt : demande-les si tu en as besoin.
- Un exemple de période déjà réalisée : n'importe quel fichier de `contenu/periodes/`, par exemple `y2n1.js`.
- Les fonctions de dessin disponibles : `contenu/_helpers.js`.

## Règles de contenu
1. **Fidèle aux sources, et complet.** Couvre toutes les notions des cours de la période, y compris celles des fichiers « réserve ». Fais **un niveau par leçon** d'origine (un dossier `…NUM3…` ou `…GGM2…`), en regroupant les toutes petites leçons. Vise 5 à 7 niveaux par période.
2. **Pas d'Haïti.** Le public est français. Remplace les gourdes par des euros, les prénoms et lieux haïtiens par des prénoms et lieux français courants. Aucune référence à l'université, aux étudiants ou à Nexus : on s'adresse à un parent.
3. **Cours** : 7 à 12 fiches par niveau, une idée par fiche, environ 60 à 150 mots chacune.
   - Classes HTML disponibles : `<div class="key">` (règle à retenir), `<div class="warn">` (piège), `<div class="tip">${mascot()}<div>astuce</div></div>`, `<div class="vis">` (zone de dessin centrée ; `<div class="cap">dessin<b>légende</b></div>` pour légender), `<div class="trio"><div><small>titre</small><b>texte</b></div>×3</div>`, `<div class="scroll"><table class="voc">…</table></div>` (tableau).
   - Au moins 70 % des fiches ont une question de vérification `k`.
   - La question de vérification doit porter sur un exemple différent de ceux expliqués dans la fiche : changer les nombres, la figure ou le contexte pour vérifier la compréhension, pas la simple mémorisation de la réponse.
   - La **dernière fiche** est `{h:\`Avec votre enfant\`,tip:true,b:\`<ul><li>…</li></ul>\`}` : 3 à 5 activités concrètes à faire à la maison.
4. **Atelier** : 12 à 15 exercices par niveau, adaptés des ateliers et corrigés d'origine, avec au moins 3 types d'exercices différents. Chaque exercice a une explication `x` qui donne la démarche.
5. **Bilan** : au moins max(32, 5 × nombre de niveaux) questions nouvelles, et au moins 5 par niveau. Chaque question porte `l:'<id du niveau>'` : c'est ce qui permet les bilans partiels. Le bilan final pose toutes les questions. Une question de bilan n'est jamais identique à une question du cours ou d'un atelier : change les nombres, la figure ou la formulation.
6. **Conseils aux parents** : chaque niveau a `pp:{d:[2 « phrases qui aident » à dire à l'enfant, entre « »], p:[2 « pièges » fréquents chez l'enfant]}`.
7. **Notions du bilan** (`skills`) : 2 à 4 groupes de notions « Je sais… ». Chaque notion est reliée au niveau, ou aux niveaux, qui la travaillent : `['Tracer la médiatrice d\'un segment','y1g1-5']` ou `['…',['y1g1-2','y1g1-3']]`. Chaque niveau doit être relié à au moins une notion.
8. **Erreurs dans les supports** : chaque erreur repérée dans les supports d'origine (calcul faux, corrigé incohérent, faute de vocabulaire, consigne ambiguë) est notée dans `contenu/erreurs-supports-originaux.md`, dans la section de la période, sous la forme : fichier source, ce qui est écrit, la correction. Corrige-la dans ton contenu.

## Règles d'écriture des questions
- Chaque question est une **phrase complète avec un verbe**, qui finit par `?`, `:` ou `.` : « Quelle est la mesure de l'angle ? » plutôt que « Mesure : ? ».
- Tout exemple d'opération montre son **résultat**.
- Sépare les exemples ou les étapes de calcul distincts par un point-virgule précédé d’une espace insécable, puis un retour à la ligne dans les fiches (`&nbsp;;<br>`). Ne les sépare pas par un point médian (`·`), qui peut être confondu avec la multiplication.
- Nombres : espace pour les milliers (`12 500`), virgule décimale (`3,25`), unités espacées (`12 cm`, `45°`). Guillemets « ». Ne mets pas de virgule juste après un nombre décimal dans une phrase (« Dans 3,25, quel… » est confus) : reformule.
- Pas de double réponse possible : une seule réponse juste dans un QCM, et les leurres doivent être nettement faux.
- `fx('[3/4]')` affiche une fraction dans les fiches. Dans le texte d'une question, écrire `3/4` suffit : la mise en forme est automatique.

## Format des questions
- `{y:'mcq',q:'…?',c:['bonne réponse','leurre','leurre','leurre'],x:'…'}` : `c[0]` est toujours la bonne réponse, l'appli mélange les choix.
- `{y:'tf',q:'Affirmation.',a:true,x:'…'}` : vrai ou faux.
- `{y:'in',q:'…?',a:['42'],n:42,x:'…'}` : réponse saisie, **seulement pour un nombre** (`n` = sa valeur ; `a:['3,5'],n:3.5`) ou une fraction (`a:['3/4']`, sans `n`). Ajoute `h:'Écris par exemple 2/7'` si le format attendu n'est pas évident. Un nombre négatif s'écrit `a:['-7'],n:-7`. Jamais de mot à taper : utilise un QCM à la place.
- `{y:'order',q:'Range … du plus petit au plus grand.',items:['a','b','c'],sep:'<',x:'…'}` : `items` dans le **bon** ordre.
- `{y:'sort',q:'Classe chaque … : …',cats:['Cat A','Cat B'],items:[['élément',0],['élément',1]],x:'…'}`. Ajoute `why:['explication de l’élément 1',…]` ou `whyCat:['justification de la catégorie 1',…]`, dans le même ordre, pour expliquer uniquement les éléments mal classés.
- `{y:'pairs',q:'Associe chaque … à son ….',p:[['gauche','droite'],…],x:'…'}` : 3 à 5 paires.
- Ajoute `v:()=>html` à n'importe quelle question pour afficher une figure au-dessus des choix, par exemple `v:()=>y1g2_angle(60)` (fonction de dessin de ton fichier).

## Figures (essentiel en géométrie)
- Dessine avec des fonctions SVG que tu écris en haut de ton fichier. Leur nom est **préfixé par ta clé** : `const y1g1_seg=(…)=>'<svg …>…</svg>'`. Tous les fichiers seront réunis dans un même script : un nom non préfixé casserait l'appli.
- Format : `<svg viewBox="…" width="100%" style="max-width:320px" role="img" aria-label="…">`. Traits `#22284a`, épaisseur 2,5. Couleurs : `#4a5bd4` (bleu), `#ff8a3d` (orange), `#2bb673` (vert), `#ef4f4f` (rouge), `#ffc531` (jaune). Texte `font-family="Lexend,sans-serif"`, `font-size` 14 à 18, `font-weight="700"`.
- Les figures doivent être **mathématiquement justes** : un angle de 60° fait vraiment 60°, des droites parallèles le sont vraiment, les codages (petits traits d'égalité, angle droit) sont aux bons endroits. Calcule les coordonnées avec `Math.cos` et `Math.sin` si besoin.
- Les fonctions existantes de `_helpers.js` sont aussi utilisables : `pie`, `rect`, `grid100`, `nline` (droite graduée), `pose` (opération posée), `potence` (division), `table` et `tableOp` (tableaux de numération), `ruler`.

## Format du fichier
```js
// <clé> : <titre>
const <clé>_fig=(...)=>'<svg ...>...</svg>';   // tes dessins, préfixés
PERIODS.push({key:'<clé>',y:<0 ou 1>,tr:'<n ou g>',n:<numéro de période>,t:'<titre de la période>',
 tip:'<un conseil court pour réussir le bilan>',
 levels:[
  {id:'<clé>-1',t:'Titre court',s:'Sous-titre court',c:'#4a5bd4',d:'#3846b0',
   lesson:[ {h:`Titre de fiche`,b:`<p>…</p>`,k:{…}}, …, {h:`Avec votre enfant`,tip:true,b:`<ul>…</ul>`} ],
   quiz:[ … 12 à 15 … ],
   pp:{d:['« … »','« … »'],p:['…','…']}},
  …
 ],
 skills:[ ['Groupe',[['Notion','<clé>-1'],…]], … ],
 bilan:[ … 20 questions ou plus … ]
});
```
Couleurs des niveaux, dans l'ordre et en boucle : `#4a5bd4/#3846b0`, `#ff8a3d/#e0661c`, `#2bb673/#1f9a5e`, `#ff5fa2/#d9407f`, `#16b8c4/#0f96a0`, `#8b5cf6/#6d3fd6`.
Utilise des gabarits `` ` `` pour `b` (on peut y mettre `${fx('[1/2]')}`, `${mascot()}`, `${<clé>_fig(…)}`). Dans les chaînes entre `'…'`, échappe les apostrophes (`l\'angle`) ou utilise des gabarits.

## Vérifier
1. `node contenu/validate.js <clé>` : recommence jusqu'à obtenir `OK`. Lis aussi les avertissements.
2. `node contenu/preview.js <clé>` écrit `contenu/preview_<clé>.html` (ignoré par git) : ouvre-le dans un navigateur pour contrôler les figures et la mise en page.
3. Relis les réponses : chaque bonne réponse doit être juste. Recalcule-les.
4. `sh contenu/assembler.sh` pour injecter les périodes dans `web/index.html`, puis commite les deux.
