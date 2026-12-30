# Bugfix Workflow

## Objectif

Diagnostiquer et corriger un défaut — comportement cassé,
incohérent, manquant, mal généré ou non conforme au comportement
attendu — en traitant la cause, avec le changement le plus petit qui
restaure le comportement attendu, sans réécriture opportuniste.

Un défaut suppose un comportement attendu connu. Si le comportement
attendu n'est documenté nulle part, la première étape est de
l'établir (spec, décision, arbitrage), pas de « corriger » vers une
préférence inventée : ce qui ajoute du comportement relève du
workflow `feature-delivery`.

## Déclencheurs

- Signalement d'un dysfonctionnement reproductible ou observé.
- Écart constaté entre le comportement réel et la spécification.
- Régression détectée par un test, une revue ou un utilisateur.
- Fichier généré ou documentation non conforme à sa source.

## Entrées

- Le symptôme exact : ce qui se passe, où, dans quelles conditions.
- Le comportement attendu et sa source (spec, décision, convention).
- Le contexte du projet : stack déclarée, conventions applicables,
  arbitrages ouverts.
- La tâche kanban de correction, si elle existe.
- Les éléments de reproduction disponibles (étapes, données,
  journaux) — sans secret ni donnée personnelle recopiés.

## Phases

### Phase 1 — Qualifier

1. Reformuler le symptôme précisément : entrée, action, résultat
   observé, résultat attendu.
2. Confirmer le comportement attendu depuis la documentation ou la
   spécification. S'il est ambigu ou absent, le faire arbitrer avant
   de corriger.
3. Vérifier qu'aucun arbitrage ouvert ne couvre déjà le sujet.
4. Évaluer l'impact : qui est touché, à quelle fréquence, avec quelle
   gravité (perte de données et sécurité d'abord).
5. S'assurer que la correction est tracée au kanban ; créer la tâche
   selon le skill `kanban-tasks` si elle manque.

**Gate de qualification** : symptôme précis, comportement attendu
sourcé, impact évalué. Sans comportement attendu confirmé, pas de
correction : escalader en question ou en arbitrage.

### Phase 2 — Reproduire et localiser

1. Reproduire le défaut de façon déterministe si possible ; sinon,
   documenter les conditions d'apparition et ce qui a été essayé.
2. Localiser la plus petite zone responsable : remonter du symptôme
   vers la cause par les preuves (code, journaux, historique), pas
   par conjecture.
3. Distinguer cause racine et symptômes secondaires : corriger la
   cause, vérifier que les symptômes disparaissent avec elle.
4. Ne pas deviner une structure de fichiers ou un comportement
   d'outil : vérifier dans le projet réel.

### Phase 3 — Corriger

1. Déplacer la tâche de `BACKLOG` vers `DOING`.
2. Appliquer la correction minimale qui restaure le comportement
   attendu, en préservant la structure existante — sauf si le défaut
   vient de la structure elle-même, ce qui se démontre et s'arbitre
   comme un changement d'architecture, pas comme un bugfix.
3. Ne pas introduire d'amélioration sans rapport, de refactorisation
   opportuniste ou de changement de périmètre dans la même
   correction. Les idées découvertes au passage deviennent des
   tâches distinctes.
4. Ajouter ou ajuster le test qui verrouille le comportement corrigé
   quand le projet a une suite de tests : le test doit échouer avant
   la correction et passer après.
5. Vérifier les zones voisines : même motif de code ailleurs,
   fichiers générés affectés, documentation décrivant l'ancien
   comportement.

### Phase 4 — Valider et clore

1. Rejouer la reproduction initiale : le symptôme a disparu.
2. Vérifier l'absence de régression sur les comportements voisins
   (suite de tests concernée, vérifications manuelles consignées).
3. Mettre à jour la documentation si elle décrivait le comportement
   fautif ou si la correction change un usage.
4. Déplacer la tâche de `DOING` vers `REVIEW`, appliquer le workflow
   `code-review`, puis `DONE` après validation.
5. Commiter de façon focalisée : ajout sélectif des fichiers de la
   correction, contrôle secrets avant commit, message nommant le
   défaut corrigé et sa cause.

**Gate de clôture** : reproduction rejouée avec succès, régressions
vérifiées, revue passée. Une correction non reproduite avant/après
est annoncée comme telle, avec son niveau de confiance réel.

## Règles

- Corriger la cause, pas seulement le symptôme visible.
- Changement minimal et compréhensible : un relecteur doit voir
  pourquoi chaque ligne modifiée est nécessaire.
- Préserver les décisions validées ; une correction qui invalide une
  décision acceptée exige un arbitrage, pas un contournement.
- Ne pas masquer un défaut par un comportement simulé ou un message
  d'erreur silencieux.
- Si la cause est hors du périmètre accessible (dépendance externe,
  accès manquant), le dire, tracer le blocage au kanban (`PAUSED`
  avec raison) et proposer le contournement éventuel comme tel.

## Erreurs et blocages

- Défaut non reproductible : consigner les tentatives, les conditions
  connues et l'instrumentation ajoutée éventuelle ; ne pas déclarer
  le défaut corrigé sans preuve.
- Cause plus large que prévu : requalifier en tâche d'architecture ou
  de migration arbitrée, plutôt qu'élargir le bugfix en silence.

## Sorties

- La zone fautive identifiée et la cause racine énoncée.
- La correction, limitée aux fichiers nécessaires, listés
  explicitement.
- La preuve de correction : reproduction avant/après, tests ajoutés
  ou rejoués.
- Les limites restantes éventuelles, dites franchement.
- La tâche kanban à jour et un commit focalisé, ou la liste exacte
  des fichiers à commiter.
