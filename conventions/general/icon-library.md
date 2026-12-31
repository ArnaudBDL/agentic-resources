---
name: icon-library
description: Convention librairie d'icônes
status: draft
maturity: experimental
---

# Convention librairie d'icônes

## Objectif

Une seule librairie d'icônes principale par projet, choisie à
l'initialisation, utilisée de façon cohérente (style, tailles,
traits, couleurs, accessibilité) dans toute l'interface — site,
administration, navigation mobile — quelle que soit la stack
(front à composants ou vues serveur).

## Choix à l'initialisation

Question obligatoire si le brief est muet (projets avec
interface) : **quelle librairie d'icônes ?** Si le brief tranche
déjà, ne pas reposer et enchaîner. Sans préférence exprimée :
**Tabler Icons par défaut**. La réponse est enregistrée dans le
profil du projet, avec la version choisie à l'interview
(placeholder `<version>` dans les gabarits, jamais figée ici).

## Bibliothèques proposées

- **Tabler Icons — principale par défaut.** Licence MIT,
  variantes **outline** et **filled**, grille et trait cohérents,
  paquets SVG et par framework. C'est le défaut maison quand le
  brief ne dit rien.
- **Remix Icon — alternative** selon le style du projet
  (outline/filled également). **Note licence** : licence propre
  depuis la v4.9 (janvier 2026), qui interdit notamment l'usage
  comme logo ; les versions ≤ 4.8 restent sous Apache 2.0.
  Vérifier la licence de la version réellement installée avant
  usage, et la tracer dans le profil du projet.
- **Lucide — alternative** selon le style du projet (outline,
  trait fin, licence ISC).
- **Phosphor — alternative** selon le style du projet
  (plusieurs graisses : thin, light, regular, bold, fill,
  duotone ; licence MIT).

Proposer les alternatives en fonction du style visé (référence
graphique fournie, ton du produit), pas comme un catalogue à
cocher : défaut Tabler, écart justifié et tracé.

## Règles d'usage

- **Une seule bibliothèque principale par projet.** Pas de
  mélange de librairies (styles et traits incompatibles) sauf
  **réserve documentée** : icône absente de la principale,
  emprunt ponctuel tracé dans le profil du projet, harmonisé
  (taille, trait, couleur) avec le reste.
- **SVG plutôt que police d'icônes** quand le build le permet :
  SVG inline ou composant de la stack, **imports ciblés /
  tree-shaking** (n'embarquer que les icônes utilisées, jamais
  la librairie entière ni une webfont complète). La police
  d'icônes ne se justifie que si la stack ne sait pas faire
  autrement, écart documenté.
- **Paquet de la stack quand il existe** (par exemple
  `@tabler/icons-react`, `@tabler/icons-vue`,
  `@tabler/icons-svelte`), sinon paquet SVG générique
  (`@tabler/icons`) : les fichiers SVG sources vivent dans les
  assets du projet (`assets/icons/` ou équivalent de la stack),
  compilés/copiés vers le servi par le bundler choisi — jamais
  d'icônes copiées à la main dans `public/`.
- **Jetons SCSS** : tailles, épaisseur de trait et couleurs
  passent par les jetons partagés du projet (`_variables.scss`
  ou équivalent) — échelle de tailles fermée (par exemple
  `$icon-size-sm/md/lg`), trait par défaut unique
  (`$icon-stroke`), couleur héritée du texte (`currentColor`)
  sauf jeton d'état explicite. Aucune taille ni couleur
  d'icône en dur écran par écran.
- **États actif / inactif** : quand la bibliothèque le permet,
  outline = inactif, **filled = actif** (navigation, barre
  basse, onglets), en plus — jamais à la place — des marques
  d'état accessibles (`aria-current`, libellé, contraste).

## Accessibilité

- Icône **décorative** (le texte voisin dit déjà tout) :
  `aria-hidden="true"`, `focusable="false"` sur le SVG, aucun
  titre lu par les technologies d'assistance.
- Icône **d'action** : le contrôle porte un **libellé
  accessible** (`aria-label` explicite, par exemple « Ouvrir le
  menu », « Fermer », « Rechercher »).
- **Jamais d'icône seule sans texte visible ni `aria-label`** :
  ni bouton muet, ni entrée de navigation réduite à un glyphe.
  En barre de navigation basse : icône **et** libellé court,
  toujours (voir convention d'organisation des vues).
- L'icône ne porte jamais seule une information d'état ou
  d'erreur : texte ou libellé accessible en plus, contraste
  suffisant, zone tactile ≥ 44 × 44 px sur mobile.

## Logos de marques

Les icônes de marques (réseaux, services tiers, moyens de
paiement…) relèvent des **droits de la marque** : vérifier les
conditions d'usage du détenteur avant de les afficher, ne pas
les modifier hors de ce que ces conditions permettent, et **ne
jamais les utiliser comme logo du produit**. Le logo du produit
est une création propre au projet, pas une icône de librairie —
y compris quand la licence de la librairie l'autoriserait
(Remix Icon l'interdit expressément depuis sa v4.9).

## Manifeste front : la règle

Partout où il y a une **interface web** et du **SCSS compilé**,
il y a un **compilateur front** (Vite ou Webpack, choix à
l'initialisation) et donc un **`package.json`** fourni dans le
starter. La librairie d'icônes y est une **dépendance installée**
(placeholder `<version>`, version choisie à l'interview puis
épinglée par le lockfile), jamais une simple note dans un README,
jamais un CDN en production sans décision tracée.

- **Symfony / Laravel avec interface web** : dépendance front
  installée dans le `package.json` de l'application, consommée
  depuis Twig / Blade (imports ciblés, seuls les SVG utilisés
  sont compilés/copiés vers le servi). Pas de repli « README
  seulement ».
- **PHP vanilla / WordPress** : `package.json` en **voie
  normale** (racine de l'application, respectivement racine du
  thème). **Repli** seulement si le build est refusé
  explicitement : ressource **téléchargée en local** dans
  `assets/icons/` (du thème pour WordPress), version et licence
  tracées dans le profil du projet, mise à jour manuelle assumée.
- **Django / Flask** : même règle — templates serveur, et
  manifeste front dès que du SCSS est compilé (`package.json` à
  côté de `assets/`, sortie vers le répertoire `static/` servi).
- **Sans interface** (API seule) ou **CSS simple** arbitré à
  l'interview pour un petit statique : ni icônes ni manifeste
  imposés ; la décision est tracée, le manifeste du starter est
  retiré proprement.

## Vérification d'initialisation (bloquant)

Point **bloquant** de la checklist d'initialisation, avant de
déclarer le projet généré : la librairie choisie est présente
dans le manifeste front, **installée** (lockfile généré), le
build SCSS passe (`assets/` → répertoire servi) et une icône de
contrôle se rend dans l'interface. Icônes non installées =
initialisation **non terminée**, pas une tâche remise à plus
tard. Seule exception : le repli local PHP vanilla / WordPress
ci-dessus, vérifié de la même façon (ressource présente dans
`assets/icons/`, version tracée, icône rendue).

## Mise en œuvre

- Gabarits hors framework : `templates/code/frontend/`
  (composant icône de référence, jetons `$icon-*` dans
  `styles/_variables.scss`, styles `components/icon.scss`).
- Starters web (`templates/projects/`) : `package.json` front
  **fourni** avec la dépendance Tabler en placeholder
  `<version>` et les scripts de build SCSS (`assets/` →
  répertoire servi) — PHP vanilla, Laravel, Symfony, Django,
  Flask, WordPress (thème) comme les fronts à composants ;
  usage de base et question d'interview rappelés dans chaque
  README.
- Changer de librairie en cours de projet = décision tracée
  (profil du projet), migration complète, pas de coexistence
  durable de deux principales.
