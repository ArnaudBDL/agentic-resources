# Release Workflow

## Objectif

Préparer une livraison — point de contrôle stable, version étiquetée
ou état déployable — de façon vérifiable : périmètre connu, contrôles
passés, risques dits, notes factuelles. Une release n'est pas un
commit de plus ; c'est l'engagement que cet état précis peut être
utilisé par d'autres.

Ce workflow prépare la release. Le déploiement effectif, la
publication et l'étiquetage suivent les permissions et validations du
projet et la policy human-in-the-loop : ils ne sont jamais implicites.

## Déclencheurs

- Le projet atteint un jalon livrable (fin de sprint, version
  annoncée, livraison client).
- Demande de préparer une version, un tag ou des notes de version.
- Point de contrôle avant une migration ou un changement risqué.

## Entrées

- L'identité du projet et sa stack déclarée.
- Le périmètre visé : fonctionnalités, corrections et changements
  inclus ; ce qui en est explicitement exclu.
- L'état du board kanban et des spécifications concernées.
- Les décisions acceptées et arbitrages ouverts affectant la version.
- Les règles du projet sur le versionnement, les branches et la
  publication, quand elles existent.

## Phases

### Phase 1 — Figer le périmètre

1. Lister ce que la version contient, à partir des tâches `DONE` et
   des changements réels, pas des intentions.
2. Lister ce qui en est exclu et où il part (sprint suivant, abandon
   assumé).
3. Vérifier qu'aucune tâche du périmètre n'est encore en `DOING` ou
   `REVIEW` sans décision explicite de l'inclure ou de l'exclure.
4. Vérifier qu'aucun arbitrage ouvert ne conditionne le contenu de la
   version sans être tranché ou assumé comme risque.

**Gate de périmètre** : contenu inclus/exclu écrit, aucune tâche du
périmètre dans un état indécis.

### Phase 2 — Vérifier l'état livrable

1. Vérifier que la structure du projet correspond aux cibles
   déclarées (stack, couches, environnements) et que les fichiers
   générés sont à jour par rapport à leurs sources.
2. Rechercher le code temporaire, les TODO détournés, les données
   factices et les comportements simulés : aucun ne part en release
   sans acceptation explicite et tracée.
3. Vérifier la documentation : installation, usage et changements de
   comportement sont à jour pour cette version.
4. Exécuter les contrôles du projet : tests, analyse statique, build
   de production. Consigner les résultats réels, y compris les
   échecs connus et acceptés.
5. Contrôler les fichiers sensibles : aucun secret, identifiant ou
   donnée personnelle dans le contenu livré ni dans les notes ;
   appliquer la policy secrets-hygiene et le contrôle avant commit.

**Gate de qualité** : contrôles exécutés et résultats consignés,
aucun temporaire non assumé, aucun secret. Un contrôle non exécuté
est dit non exécuté, jamais présenté comme passé.

### Phase 3 — Préparer les artefacts de version

1. Déterminer le numéro de version selon la convention du projet ;
   à défaut, proposer un numéro et le faire valider.
2. Rédiger les notes de version, factuelles : ajouts, corrections,
   changements incompatibles, migrations requises, limites connues.
   Aucune fonctionnalité annoncée qui n'est pas dans le périmètre
   vérifié.
3. Préparer le commit de release et le message de tag, en ajout
   sélectif des fichiers concernés (jamais un ajout global aveugle).
4. Préparer le plan de retour arrière quand la release est déployée :
   version précédente identifiable, données concernées, conditions
   de déclenchement.

### Phase 4 — Valider et publier

1. Présenter le résumé de release : périmètre, contrôles, risques,
   notes, artefacts préparés.
2. Obtenir la validation humaine requise par le projet avant tag,
   publication ou déploiement.
3. Après publication, vérifier l'état publié (tag présent, artefact
   accessible, version affichée correcte) plutôt que de le supposer.
4. Mettre à jour le board et la documentation de suivi : version
   livrée, date, tâches reportées rattachées à leur nouveau sprint.

**Gate de publication** : validation humaine obtenue, artefacts
vérifiés après coup. Sans validation, le workflow s'arrête à
« release préparée », et le dit.

## Règles

- Ne pas livrer avec une implémentation temporaire connue, sauf
  acceptation explicite et tracée dans les notes.
- Ne pas traiter un prototype comme du code de production.
- Ne pas inclure de bruit généré sans valeur pour le projet.
- Les notes de version restent factuelles : pas de promesse marketing,
  pas de fonctionnalité « bientôt » présentée comme livrée.
- Un risque connu non corrigé est écrit dans les notes ou le résumé,
  pas découvert par les utilisateurs.

## Erreurs et blocages

- Contrôle en échec : la release est suspendue ou le périmètre est
  réduit en connaissance de cause ; jamais un échec passé sous
  silence.
- Périmètre qui bouge pendant la préparation : refaire le gate de
  périmètre, ne pas empiler des ajouts de dernière minute non
  vérifiés.

## Sorties

- Le périmètre de la version : inclus, exclu, reporté.
- Les résultats des contrôles exécutés et ceux non exécutés.
- Les notes de version et le numéro proposé ou validé.
- Les risques et limites connus.
- L'état de publication réel : préparée, validée, publiée, vérifiée —
  sans confondre ces états.
