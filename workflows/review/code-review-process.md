---
name: code-review-process
status: draft
maturity: experimental
---

# Processus de relecture de code

> Statut : draft / experimental — workflow non testé en conditions réelles.

## Objet et périmètre

Ce workflow décrit le **processus** de relecture dans un projet
créé : qui relit quoi, à quel moment, avec quels délais et quels
verdicts, dans le GitFlow maison (branche feature → `dev` →
`main` publication).

Il ne duplique pas le workflow `code-review-workflow` existant,
qui décrit le déroulé d'une relecture elle-même (préparation,
analyse, commentaires). Ici, on organise le processus autour :
déclenchement, affectation, états de la PR, escalade, fusion.
En cas de recouvrement, `code-review-workflow` fait foi pour le
contenu de la relecture, le présent document pour son cadre.

## Principes

- Toute branche feature passe par une pull request vers `dev` ;
  pas de commit direct sur `dev` ni sur `main`.
- La fusion dans `dev` exige : CI du projet verte, relecture
  approuvée, aucun commentaire bloquant ouvert.
- La publication vers `main` exige en plus un rapport
  checklist-verifier sans bloquant ouvert (SEO/GEO, icônes, CI,
  docker, fixtures, admin, navigation mobile, config/routes,
  aucun message technique public, aucun secret).
- La publication `dev` → `main` est un geste séparé, avec feu
  vert humain, version SemVer et changelog à jour.
- L'auteur reste responsable de son code ; le relecteur est un
  second regard, pas un co-auteur imposé.

## Rôles

- **Auteur** : prépare une PR relisible (voir ci-dessous),
  répond aux commentaires, pousse les corrections.
- **Relecteur** : humain ou agent reviewer ; commente en
  Conventional Comments, propose un verdict.
- **Relecteur sécurité** : agent security-reviewer ou humain,
  obligatoire si la PR touche authentification, entité User,
  mémo anti-phishing, configuration ou données sensibles.
- **Vérificateur de checklist** : agent checklist-verifier
  (`agents/review/checklist-verifier.md`), avant fusion dans `dev`
  quand le périmètre touche complétude du projet, SEO/GEO ou
  configuration, et systématiquement avant publication `dev` →
  `main` ; rapport bloquant / non bloquant, aucune correction sans
  feu vert.
- **Arbitre** : la personne qui tranche en cas de désaccord
  persistant ; désignée au cadrage, par défaut le responsable
  du projet.

## Préparation de la PR par l'auteur

- Titre en Conventional Commits, issue GitHub liée.
- Description : contexte, périmètre, ce qui est hors périmètre,
  critères d'acceptation et comment ils sont vérifiés, tests
  ajoutés, captures si l'interface change (layouts, composants
  partagés), risques connus.
- Diff aussi petit que possible : une PR = une issue. Au-delà
  d'une taille relisible en une session, découper.
- Auto-relecture du diff avant demande de relecture ; CI verte
  ou échecs expliqués dans la description.

## Déroulé

1. L'auteur ouvre la PR en brouillon pendant le développement,
   puis la passe en « prête pour relecture ».
2. Affectation d'un relecteur (rotation ou compétence) et, si
   besoin, du relecteur sécurité.
3. Relecture selon `code-review-workflow` ; commentaires en
   Conventional Comments, `(blocking)` réservé à ce qui doit
   empêcher la fusion.
4. L'auteur répond à chaque commentaire : correction poussée,
   ou désaccord argumenté. Pas de résolution silencieuse d'un
   commentaire bloquant sans réponse.
5. Le relecteur vérifie les corrections (mode suivi de l'agent
   reviewer) et met à jour son verdict.
6. Verdicts possibles : `approve`, `request changes`, `comment`.
   Un `approve` avec suggestions non bloquantes autorise la
   fusion ; les suggestions deviennent des issues si elles
   méritent un suivi.
7. Fusion dans `dev` par l'auteur ou l'arbitre selon la règle
   du projet, en conservant un historique lisible ; suppression
   de la branche feature après fusion.

## Délais et escalade

- Objectif de première relecture : un jour ouvré ; au-delà,
  l'auteur relance poliment, puis l'arbitre réaffecte.
- Désaccord technique persistant après deux échanges : arbitrage
  écrit dans la PR, et ADR si la décision engage l'architecture.
- PR bloquée par une question métier : issue `question` créée,
  PR repassée en brouillon, pas de fusion « en attendant ».

## Cas particuliers

- **Correctif urgent** : branche depuis `main` si la production
  est touchée, relecture accélérée mais jamais supprimée,
  report du correctif dans `dev` immédiatement après.
- **Changement purement documentaire** : relecture allégée
  possible si le projet l'autorise au cadrage, CI toujours verte.
- **Génération par agent** : le code généré suit le même
  processus ; l'humain qui demande la génération est l'auteur
  au sens de ce workflow.
- **Fichiers à retirer** : vidés en n'y laissant que le repère
  unique de suppression (`TODO` + `: supprimer le fichier`),
  seul contenu, rien d'autre (ni déplacement, ni remplacement,
  ni chemin de remplacement), plutôt que supprimés quand la
  suppression casserait un historique ou un outil, conformément
  aux arbitrages du projet.

## Traçabilité

- Les décisions prises en relecture qui dépassent la PR sont
  consignées en ADR (MADR) ou dans `docs/`.
- Les commentaires récurrents alimentent les conventions : si le
  même point revient trois fois, c'est la convention ou le
  formateur qu'il faut ajuster, pas les relecteurs qu'il faut
  multiplier.

## Limites

- Ce processus ne remplace ni les portes qualité automatisées
  ni la relecture sécurité dédiée.
- Aucune fusion, publication ou déploiement sans feu vert humain
  quand le projet l'exige ; l'agent reviewer ne fusionne jamais.
