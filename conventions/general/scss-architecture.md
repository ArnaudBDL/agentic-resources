---
name: scss-architecture
description: Architecture SCSS imposée : partials découpés tokens/variables, base, layouts, composants (couche ui réutilisable), thèmes, pages, shames ; entrées par zone ; jamais un seul fichier styles.scss monolithique.
status: draft
maturity: experimental
---

# Convention — Architecture SCSS

SCSS par défaut pour tout projet avec styles (question seulement
pour un petit projet statique type CV). L'architecture est
**imposée et découpée en partials** ; un seul fichier
`styles.scss` (ou `style.scss`, `main.scss` fourre-tout)
monolithique est un défaut bloquant.

## Arborescence imposée

```text
app/assets/
├── entries/             points d'entrée du bundler, un par zone
│   ├── front-office.js  importe scss/main.scss + scripts de la zone
│   └── back-office.js   importe scss/admin.scss + scripts admin
├── controllers/         contrôleurs Stimulus si la stack l'utilise
├── images/ fonts/ videos/ audios/ scripts/
└── scss/
    ├── main.scss        entrée site : imports seulement
    ├── admin.scss       entrée administration, si zone admin
    ├── tokens/          variables, couleurs, espacements, typo
    │   ├── _colors.scss
    │   ├── _spacing.scss
    │   └── _typography.scss
    ├── base/            reset, éléments, utilitaires de base
    │   ├── _reset.scss
    │   └── _elements.scss
    ├── layouts/         header, footer, sidebar, topbar, offcanvas…
    │   ├── _header.scss
    │   ├── _footer.scss
    │   └── _sidebar.scss
    ├── components/      surcharges de composants propres au projet
    │   ├── _navbar.scss
    │   └── _breadcrumb.scss
    ├── ui/              couche composants réutilisable, si elle existe
    │   ├── main.scss    variables d'abord, composants un à un
    │   ├── variables/   jetons de la couche (palette, grid, spaces…)
    │   └── components/  un partiel par composant
    ├── themes/          variantes par thème (_light, _dark, light/…)
    ├── pages/           styles propres à une page, un partiel par page
    │   └── _homepage.scss
    └── shames/
        └── _shame.scss  dette CSS assumée, commentée, à résorber
```

Les dossiers `layouts/` et `pages/` miroirs des vues
(`layout/site`, `layout/admin`, `pages/site/<page>`,
`pages/admin/<page>`) quand le projet les distingue : partials
site et admin séparés si leurs habillages diffèrent.

## Règles

- `main.scss` (et `admin.scss`) ne contient que des imports ordonnés
  (tokens, base, layouts, composants, thèmes, pages, shames en
  dernier) et des commentaires de section. Un import commenté est
  une décision tracée ou un reste à retirer, pas un état durable :
  l'architecture posée mais non branchée est un défaut.
- Chaque entrée déclarée au bundler correspond à une zone réelle
  et chaque entrée référencée par un gabarit de base est déclarée ;
  tout dossier copié par le bundler (`images/`, `fonts/`, `videos/`,
  `audios/`, `icons/`…) existe. Vérifié au build, pas supposé.
- `shames/_shame.scss` accueille les correctifs honteux assumés :
  chaque règle y est commentée (pourquoi, quand la retirer) ; il ne
  devient pas un fourre-tout et se vide au fil des refontes.
- Thèmes : les variantes vivent dans `themes/`, les composants
  consomment des jetons, jamais des couleurs de thème en dur.
- Un partial = une responsabilité ; pas de fichier fourre-tout,
  pas de duplication de valeurs : toute valeur répétée devient un
  jeton dans `tokens/`.
- Imbrication limitée (3 niveaux maximum), nommage cohérent
  (BEM ou équivalent tracé), pas de `!important` sans justification
  commentée.
- Compilé vers le répertoire servi par le build (`build:css` ou
  bundler) ; aucun CSS manuscrit dans `public/`, CSS compilé =
  artefact. Build exécuté et vérifié avant livraison.
- Maquette fournie : les jetons (couleurs, typo, espacements)
  reprennent la référence, écart documenté (voir convention
  fidélité à la référence graphique).
