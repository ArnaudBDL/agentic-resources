# Feature Delivery Workflow

## Objectif

Livrer une fonctionnalité nouvelle — nouveau comportement produit,
nouvel écran, nouveau module, nouveau parcours ou nouvelle capacité
visible par l'utilisateur — depuis un périmètre confirmé jusqu'à une
tâche validée, sans élargir le périmètre en cours de route.

Ce workflow orchestre les ressources spécialisées (specs, skills
technologiques, kanban, revue). Il ne remplace ni leurs procédures,
ni les conventions et policies applicables.

## Déclencheurs

- Demande d'ajouter un comportement ou une capacité qui n'existe pas.
- Tâche kanban d'implémentation issue d'une spécification prête.
- Évolution fonctionnelle d'une fonctionnalité existante, quand elle
  ajoute du comportement plutôt qu'elle ne corrige un défaut
  (sinon : workflow `bugfix`).

## Entrées

- La spécification de la fonctionnalité, au statut prêt, avec ses
  exigences numérotées et ses critères d'acceptation observables.
- La tâche kanban qui référence cette spécification.
- Le contexte du projet : identité, cadrage, arbitrages ouverts,
  architecture et stack déclarées.
- Les décisions acceptées qui contraignent la fonctionnalité.
- Les conventions et skills des technologies touchées.

Une entrée absente ne doit pas être inventée. Si la spécification
n'existe pas ou n'est pas prête, le workflow s'arrête à la phase de
cadrage et signale ce qui manque plutôt que d'implémenter sur une
hypothèse.

## Phases

### Phase 1 — Vérifier que le travail peut commencer

1. Confirmer que le périmètre fonctionnel est validé et couvert par
   une spécification prête (voir la convention des spécifications).
2. Vérifier qu'aucun arbitrage ouvert ne bloque la fonctionnalité.
   Un arbitrage ouvert traité comme un fait confirmé est un défaut
   majeur de revue.
3. Vérifier qu'une tâche kanban référence la spécification ; la créer
   selon le skill `kanban-tasks` si elle manque, avec son fichier de
   détail et ses critères d'acceptation.
4. Identifier les couches touchées : produit, design, client,
   serveur, shell, données, documentation. Chaque couche garde sa
   responsabilité ; une fonctionnalité ne traverse les frontières
   qu'aux points prévus par l'architecture.

**Gate de démarrage** : spec prête, aucun arbitrage bloquant, tâche
kanban présente. Si le gate échoue, signaler précisément l'élément
manquant et ne pas commencer l'implémentation.

### Phase 2 — Préparer

1. Lire les conventions et skills des technologies concernées, ainsi
   que les décisions acceptées applicables.
2. Découper le travail en steps vérifiables dans le fichier de détail
   de la tâche.
3. Identifier les risques connus : données, sécurité, compatibilité,
   migration éventuelle (une migration structurante relève de son
   propre cadrage, pas d'un détour dans la fonctionnalité).
4. Déplacer la tâche de `BACKLOG` vers `DOING`.

### Phase 3 — Implémenter

1. Implémenter uniquement le périmètre confirmé de la tâche.
2. Respecter la séparation des responsabilités entre couches et les
   conventions de chaque stack ; préférer une structure explicite et
   maintenable à un raccourci astucieux.
3. Ne pas présenter de données factices ou de comportement simulé
   comme une implémentation finale. Un bouchon temporaire est nommé
   comme tel, tracé dans la tâche, et ne passe pas la revue en
   silence.
4. Ne pas modifier la structure visuelle ou les contrats publics
   au-delà de ce que la spécification demande.
5. Cocher les steps du fichier de détail au fur et à mesure.
6. Toute découverte qui élargit le périmètre (exigence implicite,
   arbitrage nouveau) est signalée et arbitrée selon la policy
   human-in-the-loop ; elle n'est pas absorbée en silence dans la
   tâche en cours.

### Phase 4 — Valider

1. Vérifier chaque critère d'acceptation de la spécification par un
   résultat observable : test automatisé quand le projet en a,
   sinon vérification manuelle décrite et reproductible.
2. Vérifier les cas limites et les comportements d'erreur prévus par
   la spec, pas seulement le chemin nominal.
3. Mettre à jour la documentation affectée quand le comportement, la
   structure ou l'usage ont changé.
4. Déplacer la tâche de `DOING` vers `REVIEW`, `updated` renseigné.

**Gate de validation** : critères d'acceptation vérifiés, tests ou
vérifications consignés, documentation à jour. « Codé » n'est pas
« validé » : la tâche reste en `REVIEW` jusqu'à la revue.

### Phase 5 — Revue et clôture

1. Appliquer le workflow `code-review` sur le périmètre livré.
2. Corriger les findings `BLOCKING` et `MAJOR` ; arbitrer ou tracer
   les `MINOR` acceptés.
3. Après validation de la revue, déplacer la tâche en `DONE`.
4. Commiter de façon focalisée : ajouter sélectivement les fichiers
   de la fonctionnalité (jamais un ajout global aveugle), appliquer
   le contrôle secrets avant commit, message décrivant le
   comportement livré.

## Gates récapitulatifs

| Gate | Condition | Si échec |
|---|---|---|
| Démarrage | Spec prête, aucun arbitrage bloquant, tâche kanban | Signaler le manque, ne pas implémenter |
| Validation | Critères d'acceptation vérifiés, doc à jour | Rester en `DOING`, corriger |
| Clôture | Revue passée, findings bloquants/majeurs résolus | Retour en `DOING` avec findings consignés |

## Erreurs et blocages

- Blocage externe (dépendance, accès, arbitrage) : tâche en `PAUSED`
  avec la raison écrite dans son détail, jamais un `DOING` figé.
- Spec contredite par la réalité du code : signaler l'écart, faire
  arbitrer, mettre à jour la spec ou le code selon la décision —
  pas les deux en silence.
- Une phase terminée n'est pas rejouée sans raison vérifiée.

## Sorties

- La fonctionnalité implémentée, limitée au périmètre confirmé.
- Les critères d'acceptation vérifiés et leur mode de vérification.
- La documentation affectée mise à jour.
- La tâche kanban en `DONE` après revue, ou son état réel et la
  raison si elle n'y est pas.
- Un commit focalisé, ou la liste exacte des fichiers à commiter si
  le commit relève de l'humain.
