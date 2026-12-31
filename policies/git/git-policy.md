---
name: git-policy
description: Policy Git commune des projets créés — renvoie à git-workflow-convention pour le détail du flux.
status: draft
maturity: experimental
---

# Git Policy

## Objet

Fixer les règles Git non négociables d'un projet créé avec la
bibliothèque. Le détail du flux — branches, fusions, nommage —
vit dans `git-workflow-convention`, qui fait foi ; cette policy
ne le recopie pas, elle pose les interdits et les feu verts.

Statut : draft / experimental, non testée sur un projet réel.

## Règles

1. **GitFlow maison** : une branche par feature ou correctif,
   fusion dans `dev`, `main` est la branche de publication.
   Pas de travail direct sur `main`, pas de déploiement depuis
   une branche de feature. Détail : `git-workflow-convention`.
2. **Conventional Commits** : type, périmètre optionnel,
   description à l'impératif ; un commit = un changement
   cohérent et testé quand c'est possible.
3. **Conventional Comments** en revue : étiquette (bloquant,
   suggestion, question, éloge) et raison, pas de commentaire
   vague qui bloque sans dire pourquoi.
4. **SemVer et changelog** : version publiée selon SemVer,
   changelog tenu à chaque publication, jamais réécrit après coup.
5. **Historique propre** : pas de réécriture d'historique déjà
   partagé sans accord explicite de toutes les personnes touchées.
6. **Aucun secret dans l'historique** : un secret commité est
   un secret compromis — rotation d'abord, nettoyage ensuite,
   selon `secrets-hygiene-policy` ; `.env.dist` clés vides.
7. **`.gitignore` de référence** intégré dès l'initialisation
   selon `gitignore-convention` ; un fichier généré ne se
   versionne pas sans raison écrite.

## Feu verts humains

- Push sur une branche partagée, fusion dans `dev` ou `main`,
  publication d'une version, suppression de branche distante :
  feu vert humain explicite, jamais déduit d'un silence.
- L'agent prépare branche, commits et description de demande
  de fusion ; l'humain relit et déclenche.
- Une exception d'urgence se trace dans la tâche GitHub avec
  sa raison, puis se régularise.

## Interdits

- Force-push sur `dev` ou `main`.
- Commit direct sur `main`, même « petit correctif ».
- Fichier retiré supprimé en silence par génération : on le
  vide en n'y laissant que le repère unique de suppression
  (`TODO` + `: supprimer le fichier`), seul contenu, rien
  d'autre (ni déplacement, ni remplacement, ni chemin de
  remplacement) ; l'humain supprime.
- Binaire ou donnée personnelle versionnés sans décision tracée.
- Message de commit qui cite un secret, un client ou une
  donnée personnelle.

## Vérification

- La branche de travail part de `dev` à jour.
- Les commits suivent Conventional Commits, relus avant push.
- La demande de fusion cite la tâche GitHub et les tests passés.
- Le changelog est à jour avant toute publication SemVer.

## Limites

- Cette policy ne remplace ni `git-workflow-convention`
  (le flux) ni `versioning-convention` (les versions).
- Un projet existant avec un autre flux cohérent le conserve ;
  l'écart est signalé et arbitré, pas corrigé en silence.
- Exemples génériques uniquement ; aucun projet réel cité.
