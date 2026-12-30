---
name: scss-architecture
description: Architecture SCSS imposée : partials découpés tokens, base, layouts, composants, pages ; jamais un seul fichier styles.scss monolithique.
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
app/assets/scss/
├── main.scss            point d'entrée : imports seulement
├── tokens/              variables, couleurs, espacements, typo
│   ├── _colors.scss
│   ├── _spacing.scss
│   └── _typography.scss
├── base/                reset, éléments, utilitaires de base
│   ├── _reset.scss
│   └── _elements.scss
├── layouts/             header, footer, sidebar, topbar, offcanvas…
│   ├── _header.scss
│   ├── _footer.scss
│   └── _sidebar.scss
├── components/          boutons, cartes, modales, toasts, formulaires
│   ├── _buttons.scss
│   └── _cards.scss
└── pages/               styles propres à une page, un partial par page
    └── _homepage.scss
```

Les dossiers `layouts/` et `pages/` miroirs des vues
(`layout/site`, `layout/admin`, `pages/site/<page>`,
`pages/admin/<page>`) quand le projet les distingue : partials
site et admin séparés si leurs habillages diffèrent.

## Règles

- `main.scss` ne contient que des imports ordonnés (tokens, base,
  layouts, composants, pages) et des commentaires de section.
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
