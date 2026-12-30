# Exemple Angular — feature « items » complète

> **Statut : draft / experimental — non testé.**
> Cet exemple illustre une architecture, il n'a pas été compilé ni exécuté
> dans un projet réel. Vérifier les versions et adapter avant tout usage.

## Ce que cet exemple illustre

Une feature Angular autonome et complète, dans l'architecture imposée
`src/{configs,core,features,pages,shared,layouts}` : une feature vit sous
`features/<nom>/`, regroupe ses modèles, services, composants et routes,
et ne dépend ni d'une autre feature ni des pages qui l'affichent.

La feature d'exemple, générique, gère des « items » (nom, description,
statut) : liste, détail, création et édition via un formulaire typé.

Points démontrés :

- composants **standalone**, `ChangeDetectionStrategy.OnPush`, signaux
  pour l'état local, `input()` / `output()` typés ;
- un composant = une responsabilité, un fichier par responsabilité
  (`.ts`, `.html`, `.scss` séparés, jamais tout dans un seul fichier) ;
- service d'accès API isolé, injection via `inject()`, erreurs
  transformées en message affichable ;
- routes propres à la feature, chargées en lazy loading depuis l'app ;
- SCSS par défaut, styles scopés au composant ;
- test unitaire du composant liste (états chargement / vide / erreur).

## Arborescence

```text
src/app/features/items/
├── index.ts                      # surface publique de la feature
├── items.routes.ts               # routes lazy de la feature
├── models/item.model.ts          # types métier + payloads API
├── services/item.service.ts      # accès HTTP uniquement
└── components/
    ├── item-list/                # liste + états + navigation
    ├── item-detail/              # lecture d'un item
    └── item-form/                # création / édition (formulaire typé)
```

Les layouts (header, top bar, sidebar, footer, breadcrumb) et les
composants partagés (modal, toast, alerte, accordéon, carousel) vivent
hors de la feature, dans `layouts/` et `shared/` : la feature les consomme,
elle ne les redéfinit pas.

## Comment lire cet exemple

1. `models/item.model.ts` — le vocabulaire métier d'abord.
2. `services/item.service.ts` — le contrat avec l'API (REST, pagination).
3. `components/item-list/` — le composant de référence (signaux, états).
4. `components/item-form/` — formulaire réactif typé, validation.
5. `items.routes.ts` puis `index.ts` — comment la feature se branche.

## Brancher dans un projet créé

Dans les routes de l'application (hors exemple) :

```ts
{
  path: 'items',
  loadChildren: () =>
    import('./features/items/items.routes').then((m) => m.ITEMS_ROUTES),
}
```

Prérequis du projet : `provideHttpClient()` et `provideRouter()` dans la
configuration de l'app, une URL d'API fournie par `configs/`
(placeholder `<api-base-url>`, jamais d'URL ni de secret en dur).
Versions : Angular `<version>` et TypeScript `<version>`, choisies à
l'interview de cadrage, jamais figées dans l'exemple.

## Limites

- Aucune authentification démontrée : le garde de route et l'intercepteur
  HTTP relèvent de `core/` (voir convention d'authentification).
- Pagination affichée en lecture seule (page courante / total) ; les
  contrôles de navigation de pages sont à ajouter selon le besoin.
- Exemple non testé : lancer `ng test` et `ng build` après intégration.

## Renvois

- Convention : `angular-convention`
- Skill : `angular-feature-skill`
- Starter : `angular-web-application-template`
- Layouts et composants partagés : skill dédiée de la bibliothèque
