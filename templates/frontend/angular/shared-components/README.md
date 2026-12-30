# Gabarit — Composants partagés Angular

> Statut : draft / experimental. Ce gabarit est un point de départ
> à adapter, pas une bibliothèque figée.

## Contenu

Cinq composants de référence, autonomes (*standalone*), génériques
et sans aucun texte métier :

| Répertoire | Sélecteur | Rôle |
|---|---|---|
| `modal/` | `app-modal` | fenêtre modale posée par-dessus le layout, contenu projeté |
| `toast/` | `app-toast` | notification éphémère (info, succès, avertissement, erreur) |
| `alert/` | `app-alert` | message persistant dans le flux de la page |
| `accordion/` | `app-accordion` | panneaux dépliables, un seul ouvert par défaut |
| `carousel/` | `app-carousel` | défilement d'images navigable au clavier |

Chaque composant = trois fichiers : `<nom>.ts`, `<nom>.html`,
`<nom>.scss` (template et style externes). Le test
(`<nom>.spec.ts`) est à écrire dans le projet, à côté du
composant, selon le skill
`skills/frontend/angular/angular-layouts-shared-components/SKILL.md`.

## Mode d'emploi

1. **Copier seulement ce qui sert.** Copier chaque composant retenu
   dans `src/shared/components/<nom>/` du projet. Ne pas copier
   les cinq « au cas où » : un composant partagé naît d'un besoin
   réel, consommé par plusieurs domaines (voir les critères de
   promotion dans le skill).
2. **Adapter le préfixe.** Les sélecteurs utilisent `app-` ; les
   remplacer par le préfixe du projet s'il diffère, dans le `.ts`
   et partout où le composant est utilisé.
3. **Brancher les tokens.** Les styles SCSS consomment des
   variables CSS custom properties avec valeurs de repli
   (`var(--modal-radius, 0.75rem)`). Définir les tokens du projet
   (couleurs, espacements, rayons, ombres, durées, z-index) au
   niveau global et, si le projet a ses propres variables SCSS,
   remplacer les replis par ces variables. Aucune valeur magique
   ne doit subsister dans le composant adapté.
4. **Adapter la syntaxe à la version choisie.** Les versions sont
   choisies à l'interview d'initialisation du projet ; ce gabarit
   ne fige aucune version. Il est écrit avec les inputs/outputs en
   signaux (`input()`, `output()`) et la syntaxe de contrôle de
   flux `@if`/`@for`. Si la version retenue ne les connaît pas,
   convertir en décorateurs `@Input()`/`@Output()` et en directives
   structurelles (`*ngIf`, `*ngFor`), et ajuster `standalone: true`
   selon qu'il est explicite ou implicite dans cette version —
   sans changer les contrats d'API.
5. **Écrire les tests.** Un `<nom>.spec.ts` par composant copié :
   rendu selon les inputs, émissions, clavier, attributs aria
   (détail dans le skill).
6. **Vérifier.** Build, tests, navigation au clavier sur une page
   réelle (focus trap du modal, flèches de l'accordéon et du
   carousel, `Échap`), rendu aux breakpoints du projet.

## Contrats d'API (résumé)

- `app-modal` — inputs `open`, `title`, `closeOnBackdrop` ;
  output `closed` ; contenu projeté, pied via `[modal-footer]`.
  L'état ouvert appartient à l'appelant : le composant émet
  `closed`, l'appelant repasse `open` à `false`.
- `app-toast` — inputs `message`, `variant`, `dismissible`,
  `durationMs` (0 = pas de fermeture automatique) ; output
  `dismissed`.
- `app-alert` — inputs `title`, `message`, `variant`,
  `dismissible` ; output `dismissed`.
- `app-accordion` — inputs `items` (`{ id, title, content }[]`),
  `allowMultiple` ; output `toggled` (`{ id, open }`).
- `app-carousel` — inputs `slides` (`{ id, src, alt, caption? }[]`),
  `ariaLabel` ; output `slideChanged` (index). Pas de défilement
  automatique.

Les libellés d'interface génériques (« Fermer », « Précédent »,
« Suivant ») sont à brancher sur le mécanisme de langue du projet
si celui-ci en a un.

## Références

- Skill de mise en œuvre :
  `skills/frontend/angular/angular-layouts-shared-components/SKILL.md`
- Conventions : `conventions/frameworks/angular.md` (architecture
  en six répertoires, standalone, `inject()`),
  `conventions/general/view-organization.md` (règle layout /
  composant partagé, SCSS par défaut).
