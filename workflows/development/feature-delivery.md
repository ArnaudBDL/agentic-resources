# Workflow Feature Delivery

## Objectif

Livrer une fonctionnalité nouvelle, de la spécification à la
fusion dans `dev`, sans élargir le périmètre en cours de
route. La publication depuis `main` relève ensuite de
`workflows/development/release.md`.

Chaîne : spec → issue → branche `feat/…` → implémentation →
PR vers `dev` → CI → revue → fusion squash dans `dev`.

Conventions : `task-tracking.md`, `git-workflow.md`,
`code-review.md`, `versioning.md`.

## Déclencheurs

- Issue `Ready` décrivant un comportement nouveau.
- Exigence de spec prête à implémenter.

## Entrées

- Issue avec critères d'acceptation observables (DoR).
- Spec ou décision liée ; arbitrages ouverts identifiés.
- Conventions et skills de la stack touchée.

## Phases

### 1. Vérifier que le travail peut commencer

- DoR respectée (voir `task-tracking.md` §5) ; sinon,
  compléter l'issue avant de coder.
- Aucun arbitrage ouvert ne conditionne le périmètre ; s'il
  y en a un, le faire trancher ou réduire le périmètre à la
  partie non conditionnée, en le disant dans l'issue.
- Dépendances fusionnées ou contournables explicitement.

### 2. Préparer

- Branche depuis `dev` à jour : `feat/<issue>-<slug>`.
- Issue passée en `In progress`, assignée.
- Découpage en commits logiques prévu ; si la feature est
  grosse, plan de PRs successives plutôt qu'une PR géante.
- Feature flag décidé si la livraison est progressive,
  risquée ou doit attendre une activation : nom du flag,
  défaut (éteint), critère et échéance de retrait écrits
  dans l'issue. Un flag sans plan de retrait devient de la
  dette permanente.
- Migrations de données pensées en expand-contract :
  1. **Expand** : ajouter colonnes/tables compatibles,
     déployer le code qui écrit dans les deux formes.
  2. **Migrate** : basculer les lectures, remplir l'existant.
  3. **Contract** : retirer l'ancienne forme, dans une
     version ultérieure.
  Jamais de migration destructive dans la même release que
  le code qui en dépend.

### 3. Implémenter

- Commits Conventional Commits focalisés, ajout sélectif,
  scan de secrets (voir `git-workflow.md` §5-6).
- Tests écrits avec le comportement : critères d'acceptation
  couverts, cas limites pertinents.
- Documentation et ligne de changelog (`Unreleased` →
  `Added`/`Changed`) dans la même branche.
- Périmètre figé : une idée nouvelle devient une issue,
  pas un ajout silencieux. Un écart nécessaire est dit dans
  l'issue avant d'être codé.

### 4. Ouvrir la PR et passer la CI

- PR vers `dev` avec le gabarit du projet : issue liée
  (`Closes #123`), ce qui change, ce qui a été testé,
  captures si interface, flag et migration signalés.
- Auto-revue du diff avant demande de relecture.
- CI verte : tests, lint, typecheck, scans. Une CI rouge se
  corrige sur la branche, pas en fusionnant « quand même ».

### 5. Revue et fusion

- Revue selon `code-review.md` (Conventional Comments,
  checklist, CODEOWNERS).
- Conversations `blocking` résolues, approbation obtenue
  (ou auto-revue documentée en solo).
- Fusion **squash** dans `dev`, titre Conventional Commits,
  pieds conservés (`Closes`, `BREAKING-CHANGE`).
- Branche supprimée, issue en `Done` (ou fermée par la
  fusion selon la branche par défaut), flag et suivi de
  retrait confirmés.

## Gates récapitulatifs

| Gate | Condition |
| --- | --- |
| Démarrage | DoR, pas d'arbitrage bloquant |
| PR | auto-revue faite, changelog, tests |
| Fusion | CI verte, revue approuvée, `blocking` résolus |
| Done | fusionné dans `dev`, critères vérifiés |

## Erreurs et blocages

- Spec contredite par la réalité du code : arrêter, signaler
  dans l'issue, faire arbitrer ; ne pas choisir en silence.
- Dépendance bloquante découverte : drapeau `blocked` sur
  l'issue, lien vers le bloqueur, WIP libéré.
- Feature devenue trop grosse : découper, livrer la partie
  cohérente derrière flag, issues filles pour le reste.

## Sorties

- Feature fusionnée dans `dev`, prête pour la prochaine
  release ; état dit honnêtement (intégrée ≠ publiée).
- Issues de suivi créées pour tout ce qui a été reporté.
