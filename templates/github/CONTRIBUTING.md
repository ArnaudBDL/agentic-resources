# Contribuer

<!-- À installer à la racine du dépôt ou dans .github/.
     Adapter les commandes à la stack du projet. -->

Merci de contribuer. Ce document dit comment le projet
travaille ; le suivre évite les allers-retours en revue.

## Avant de coder

- Le suivi se fait dans GitHub Issues + Projects, y compris
  pour les petits changements. Ouvrir ou prendre une issue
  avant de commencer ; les formulaires bug et feature
  guident la rédaction.
- Une issue prête a des critères d'acceptation observables.
  Si ce n'est pas le cas, en discuter dans l'issue d'abord.
- Faille de sécurité : voir `SECURITY.md`, pas d'issue publique.

## Branches et commits

- Modèle GitFlow : une branche par feature depuis `dev`,
  fusion dans `dev` une fois validée, `main` réservée à la
  publication. Hotfix depuis `main`, reporté dans `dev`.
- Noms de branche alignés sur les types Conventional Commits :
  `feat/<issue>-<slug>`, `fix/<issue>-<slug>`, `docs/…`, etc.
- Messages au format Conventional Commits intégral
  (`feat(scope): …`, `fix: …`, `BREAKING-CHANGE:` si rupture,
  `Closes #123`).
- Ajout sélectif uniquement : jamais `git add .`. Relire le
  diff indexé avant chaque commit, aucun secret dans le dépôt.

## Développement

```bash
# [commande d'installation des dépendances]
# [commande de lancement en local]
# [commande de tests]
# [commande de lint / formatage]
```

- Tests pour tout comportement nouveau ou corrigé ; un bug
  commence par un test de régression qui échoue.
- Documentation et ligne de `CHANGELOG.md` (`Unreleased`)
  mises à jour dans la même PR si le changement est visible.

## Pull requests

- PR vers `dev` (vers `main` uniquement pour un hotfix ou une
  release), titre Conventional Commits, gabarit rempli,
  issue liée.
- Auto-relecture du diff avant demande de relecture.
- CI verte, conversations de revue résolues, approbation des
  propriétaires de code (`CODEOWNERS`) sur les zones sensibles.
- Commentaires de revue en Conventional Comments
  (`issue (blocking): …`, `suggestion (non-blocking): …`).
- Fusion en squash ; la branche est supprimée après fusion.

## Ce qui aide la revue

- PR petites et focalisées, un sujet par PR.
- Description qui dit ce qui change, pourquoi, et comment
  c'est testé.
- Captures avant/après si l'interface change, sans données
  personnelles réelles.
