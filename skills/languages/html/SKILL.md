---
name: html
description: Écrire du HTML sémantique et accessible (structure, formulaires, ARIA, SEO de base) pour les vues d'un projet créé, quel que soit le framework. À utiliser pour toute page, tout composant ou toute correction de balisage. / Write semantic, accessible HTML for a created project's views, whatever the framework.
---

# Skill HTML

> Statut : draft / experimental. Non testé sur un projet complet ; à valider
> lors de la première utilisation réelle, puis à ajuster.

## Objectif

Produire un balisage qui dit ce que le contenu est, avant de dire à quoi
il ressemble : structure sémantique, accessibilité réelle (clavier, lecteur
d'écran, zoom), formulaires utilisables, métadonnées propres. Le HTML est
le contrat entre le contenu, le CSS (SCSS par défaut) et le JavaScript.

## Entrées

- La maquette ou la description de la page / du composant.
- Le contexte : framework ou templates serveur, langue du contenu,
  layouts et composants partagés déjà en place dans le projet.
- Les exigences connues : référencement, partage social, niveau
  d'accessibilité visé à l'interview.

## Instructions

### Structure sémantique

1. Un seul `<h1>` par page, hiérarchie de titres sans saut de niveau
   (`h2` puis `h3`, jamais `h2` puis `h4` pour la taille : la taille est
   affaire de CSS).
2. Repères natifs : `<header>`, `<nav>`, `<main>` (un seul), `<aside>`,
   `<footer>`, `<section>` et `<article>` quand le contenu le justifie.
   Ces repères correspondent aux layouts du projet (header, top bar,
   sidebar, footer, breadcrumb, drawer, loader) : le layout porte le
   repère, le composant partagé porte le contenu.
3. Listes pour les énumérations (`<ul>`, `<ol>`, `<dl>`), tableaux pour les
   données tabulaires (`<th scope>`, `<caption>`), `<button>` pour les
   actions, `<a href>` pour les navigations. Jamais de `<div onclick>`
   ni de lien `href="#"` qui fait semblant d'être un bouton.
4. Texte : `<p>` pour les paragraphes, `<strong>`/`<em>` pour l'emphase
   sémantique, `<time datetime="…">` pour les dates, `<address>` pour les
   coordonnées. Pas de `<br>` en chaîne pour espacer : c'est le CSS.
5. Images : `<img alt="…">` décrivant la fonction ou le contenu, `alt=""`
   si purement décorative ; `width`/`height` ou ratio pour éviter les
   décalages de mise en page ; `<figure>`/`<figcaption>` si légende.

### Accessibilité (a11y)

1. Tout est utilisable au clavier : ordre de tabulation logique (celui du
   DOM), focus visible (jamais `outline: none` sans remplacement),
   lien d'évitement « Aller au contenu » sur les pages à navigation lourde.
2. Chaque champ de formulaire a un `<label>` associé (`for`/`id`) visible ;
   le `placeholder` n'est pas une étiquette. Regrouper par `<fieldset>` /
   `<legend>` quand des champs forment un ensemble (radios, cases).
3. Erreurs de formulaire : message lié au champ (`aria-describedby`),
   `aria-invalid="true"`, résumé d'erreurs en haut avec liens vers les
   champs, focus déplacé sur le résumé après soumission échouée.
4. ARIA en dernier recours : d'abord l'élément natif qui fait déjà le
   travail. Quand ARIA est nécessaire (modal, accordéon, toast, carousel —
   composants partagés du projet), appliquer le motif complet : rôles,
   états (`aria-expanded`, `aria-selected`), gestion du focus (piège dans
   la modal, retour du focus à la fermeture), touches attendues (Échap,
   flèches).
5. Contenu dynamique : `aria-live="polite"` pour les confirmations (toast),
   `assertive` réservé aux alertes urgentes ; ne pas déplacer le focus
   sans action de l'utilisateur.
6. Contrastes et tailles relèvent du CSS, mais le HTML ne doit pas les
   saboter : pas de texte en image, pas d'information portée par la seule
   couleur (ajouter texte ou icône libellée).
7. Langue déclarée : `<html lang="fr">` (ou langue du contenu),
   `lang` local sur les passages en autre langue.

### Formulaires

1. `method` et `action` explicites, jeton CSRF inclus quand le projet
   l'exige, bouton de soumission `<button type="submit">` libellé par
   l'action (« Enregistrer », pas « OK »).
2. Types d'input précis : `email`, `tel`, `url`, `number`, `date`,
   `password` ; `autocomplete` renseigné (`email`, `current-password`,
   `name`…) pour aider navigateurs et gestionnaires de mots de passe.
   Le login étant l'adresse e-mail, le champ de connexion est
   `type="email"` avec `autocomplete="username"`.
3. Contraintes natives (`required`, `minlength`, `pattern`) en aide à la
   saisie, jamais en seule validation : le serveur revalide tout.
4. Aides et formats attendus écrits en texte visible lié au champ, pas
   seulement en infobulle.

### Métadonnées et tête de document

1. `<title>` unique et descriptif par page, `<meta name="description">`
   quand la page est publique, `charset` en premier, `viewport` adapté.
2. Partage social (`og:title`, `og:description`, `og:image`) sur les pages
   publiques si le cadrage le demande ; URL canonique si duplication
   possible.
3. Favicon et icônes déclarés une fois dans le layout de base, pas par page.
4. Scripts en `defer` ou en fin de document selon la convention du projet ;
   aucun script bloquant dans le `<head>` sans justification mesurée.

### Hygiène du balisage

1. Indentation cohérente, attributs entre guillemets doubles, éléments
   fermés selon la syntaxe du moteur de templates du projet.
2. `id` uniques dans la page, réservés aux ancres, labels et ARIA ;
   le style passe par les classes, jamais par les `id`.
3. Aucune donnée non échappée injectée dans le HTML : l'échappement du
   moteur de templates reste actif, `|raw` (ou équivalent) seulement sur
   du contenu maîtrisé et justifié en revue.
4. Commentaires HTML rares et utiles (délimitation de layout), jamais de
   code mort commenté livré en production.

## Vérification

- Validation du balisage (validateur du projet ou en ligne) sans erreur.
- Parcours clavier complet de la page : tabulation, focus visible,
  activation des contrôles, fermeture des modals à Échap.
- Lecture rapide au lecteur d'écran ou via l'arbre d'accessibilité des
  outils de développement : titres, repères, labels annoncés correctement.
- Zoom à 200 % sans perte de contenu ni défilement horizontal parasite.
- Contrôle des `alt`, des labels et de l'unicité du `<h1>` dans le diff.

## Limites

- Skill draft : le niveau d'accessibilité cible (référentiel et seuil) est
  tranché à l'interview ; ce skill vise le socle qui satisfait la plupart
  des projets.
- Le HTML ne compense pas un design inaccessible : si la maquette impose
  un motif problématique, le signaler plutôt que le maquiller en ARIA.
