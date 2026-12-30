# View Organization Convention

## Objectif

Définir une organisation claire et évolutive des vues d'une application,
indépendamment du framework, du moteur de rendu ou du langage utilisé.

Les noms de répertoires proposés sont des conventions logiques. Un projet
doit respecter les contraintes et conventions de son framework lorsqu'elles
sont différentes.

## Structure de référence

```text
<view-root>/
├── layouts/
│   ├── public/
│   └── admin/
├── pages/
│   ├── public/
│   │   ├── homepage/
│   │   ├── feature-a/
│   │   └── feature-b/
│   └── admin/
│       ├── dashboard/
│       ├── feature-a/
│       └── feature-b/
├── components/
├── errors/
└── emails/
```

Les répertoires facultatifs ne sont créés que lorsqu'ils répondent à un besoin
réel. La structure peut être simplifiée pour les petits projets.

`public/` et `admin/` représentent des espaces de l'application, pas des
pages individuelles. Les vues publiques et d'administration sont regroupées
séparément afin que chacune puisse avoir ses propres pages et layouts.

## Responsabilités

### `layouts/`

Contient les structures générales partagées par plusieurs pages, par exemple
le cadre du site, de l'administration ou d'un espace de compte.
Cette répartition vaut pour **n'importe quel type de projet**, pas
seulement un framework donné ; on parle de **layouts**, pas de
« shell ».

Un layout définit la structure commune et le point d'insertion du contenu
de la page. Les layouts peuvent être séparés par espace, par exemple
`layouts/public/` et `layouts/admin/`. Il ne doit pas contenir la logique
métier des pages.

Chaque responsabilité du layout est un composant autonome séparé,
visible dans `layouts/` : conteneur principal, header, top bar,
sidebar, footer, breadcrumb, menu mobile, drawer, loader global.
Jamais tout le layout dans un seul fichier.

### `pages/`

Contient les vues correspondant aux pages accessibles dans l'application.
Les pages sont d'abord séparées par espace d'accès, puis regroupées par
domaine fonctionnel lorsque leur nombre ou leur complexité le justifie.

Les vues d'une page ou d'un domaine restent ensemble. Une organisation par
action — liste, détail, création, modification — peut être utilisée lorsque
cela améliore la compréhension.

### `components/`

Contient les composants HTML réutilisables par plusieurs pages
ou domaines : modal, toast, barre d'alerte, accordéon, carousel,
cartes, formulaires partagés, messages d'état. Dans une
architecture à `shared/`, ils vivent dans `shared/components/`.
Le modal se pose **par-dessus** le layout : ce n'est pas une
partie prenante du layout.

Un élément utilisé par une seule page doit rester local à cette page,
sauf si une extraction améliore clairement sa lisibilité ou sa maintenance.

Les composants sont regroupés par domaine ou par type lorsque leur nombre
le justifie.

### Fragments propres à une page

Les fragments utilisés uniquement par une page ou une fonctionnalité restent
à proximité de cette page, dans un sous-répertoire explicite si nécessaire.

Ne pas créer simultanément `partials/` et `components/` sans définir une
différence claire entre leurs responsabilités.

### `errors/`

Peut contenir les vues d'erreur communes à plusieurs parties de l'application,
par exemple les pages introuvables ou les erreurs serveur.

Une erreur propre à une fonctionnalité peut rester dans le domaine concerné.

### `emails/`

Peut contenir les modèles de courriels HTML ou texte lorsqu'ils sont rendus
par le même mécanisme que les autres vues.

Les modèles de courriels doivent être séparés des pages web lorsqu'ils ont
des contraintes de présentation ou de rendu différentes.

## Règle de répartition layout / composant partagé

- **Toujours là, même place, toutes les pages = layout**
  (conteneur principal, header, top bar, sidebar, footer,
  breadcrumb, menu mobile, drawer, loader global).
- **Apparaît/disparaît, ou réutilisé dans une page = composant
  partagé** (modal, toast, barre d'alerte, accordéon, carousel).

En cas de doute, appliquer ce test plutôt que l'habitude du
framework.

## Styles : SCSS par défaut

Pour les projets avec styles, **SCSS est le défaut maison**,
quelle que soit la stack front. Exception : un petit projet
statique type CV n'en a pas forcément besoin ; le choix peut
faire l'objet d'une question pendant l'interview
d'initialisation, et la réponse est enregistrée dans le profil
du projet. Ne pas mélanger CSS et SCSS sans raison écrite.

## Ressources statiques

Les fichiers statiques destinés à être servis directement, tels que les
feuilles de style, scripts, polices et images, restent dans le répertoire
statique prévu par l'application et non dans la hiérarchie des vues.

## Règles d'adaptation

- Préserver l'organisation déjà établie dans un projet existant.
- Ne pas déplacer ou renommer les vues en dehors du périmètre demandé.
- Utiliser les noms conventionnels du framework lorsque celui-ci en impose.
- Choisir l'extension des fichiers selon le moteur de rendu et les conventions
  du projet ; aucune extension unique n'est imposée par cette convention.
- Enregistrer ou configurer explicitement le moteur si l'extension choisie
  diffère de son extension par défaut.
- Distinguer les templates rendus côté serveur des fichiers statiques, même
  lorsqu'ils utilisent tous deux l'extension `.html`.
- Configurer explicitement la racine des vues si elle ne correspond pas
  à la convention du framework.
- Éviter les répertoires vides et les niveaux de sous-dossiers sans bénéfice.
- Faire évoluer le découpage avec les domaines fonctionnels réels du projet.

## Principe fondamental

L'organisation doit rendre la responsabilité et le périmètre d'une vue
faciles à identifier. Les vues de page, les structures partagées,
les composants réutilisables et les ressources statiques ne doivent pas
être mélangés.

## Mise en œuvre

Pour Angular, cette convention est mise en œuvre par le skill
`skills/frontend/angular/angular-layouts-shared-components/SKILL.md`
(arbre `layouts/`, contrats d'API, accessibilité, tokens SCSS,
tests, critères de promotion vers `shared/`), à partir du gabarit
`templates/frontend/angular/shared-components/` (modal, toast,
alert, accordion, carousel de référence, à copier dans
`shared/components/` et adapter au projet).
