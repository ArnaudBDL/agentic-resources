# Resource Validation Policy

## 1. Objectif

Cette politique définit les règles de validation et de contrôle
des ressources utilisées par les agents IA.

Elle s'applique aux ressources du dépôt `agentic-resources`,
ainsi qu'aux ressources spécifiques aux projets qui l'adoptent.

Son objectif est de garantir la cohérence, la fiabilité,
la compatibilité et la maintenabilité des ressources agentiques.

Les agents doivent détecter et signaler les anomalies sans
modifier automatiquement les ressources partagées.

## 2. Périmètre

Cette politique couvre les ressources suivantes :

- Agents
- Skills
- Prompts
- Workflows
- Tools
- MCP
- Integrations
- Orchestration
- Memory
- Templates
- Schemas
- Examples
- Policies
- Conventions
- Evaluations
- Registry

Les contrôles s'appliquent lors de la découverte, du chargement,
de l'utilisation, de la création et de la modification des ressources.

## 3. Principes généraux

Les agents doivent :

1. Vérifier la disponibilité des ressources nécessaires.
2. Contrôler leur cohérence avec le contexte du projet.
3. Identifier les instructions contradictoires.
4. Détecter les informations manquantes ou ambiguës.
5. Vérifier la compatibilité des ressources utilisées ensemble.
6. Signaler les erreurs et les comportements potentiellement dangereux.
7. Proposer des corrections lorsque cela est possible.
8. Ne jamais masquer une anomalie significative.
9. Ne jamais inventer une règle ou une information manquante.
10. Ne pas modifier les ressources partagées sans autorisation.

Les vérifications doivent être proportionnées à la tâche demandée.

Un agent ne doit pas interrompre inutilement son travail
pour une anomalie sans conséquence sur l'opération en cours.

## 4. Catégories d'anomalies

### 4.1 Ressource manquante

Une ressource est considérée comme manquante lorsqu'elle est
nécessaire à l'exécution d'une tâche, mais qu'elle est absente
ou inaccessible.

Exemples :

- Skill référencé mais introuvable.
- Template requis mais absent.
- Convention déclarée mais inaccessible.
- Schéma de validation manquant.
- Dépendance non résolue.
- Fichier référencé dans le registre inexistant.

Comportement attendu :

1. Identifier la ressource manquante.
2. Vérifier si une alternative compatible existe.
3. Évaluer l'impact sur la tâche.
4. Signaler l'anomalie.
5. Proposer la création ou la correction de la ressource.

Ne pas créer automatiquement une ressource partagée manquante.

### 4.2 Instructions contradictoires

Une contradiction existe lorsque plusieurs instructions
applicables imposent des comportements incompatibles.

Exemples :

- Un skill impose des tables SQL au pluriel.
- Une convention impose des tables SQL au singulier.
- Un workflow demande une suppression interdite par une policy.
- Deux ressources imposent des versions incompatibles.
- Un template ne respecte pas les conventions applicables.

Comportement attendu :

1. Identifier les instructions concernées.
2. Localiser leurs fichiers d'origine.
3. Déterminer si une règle de priorité permet de résoudre le conflit.
4. Appliquer la règle prioritaire lorsqu'elle est explicite.
5. Signaler la contradiction.
6. Proposer une correction des ressources concernées.

Ne pas choisir arbitrairement entre deux instructions
de même priorité lorsqu'elles sont incompatibles.

### 4.3 Ressource erronée

Une ressource est erronée lorsqu'elle contient des informations
incorrectes, invalides ou incompatibles avec son objectif.

Exemples :

- Syntaxe YAML invalide.
- Schéma JSON incorrect.
- Commande incompatible avec l'environnement.
- Exemple de code non fonctionnel.
- Référence vers une API inexistante.
- Instruction techniquement incorrecte.

Comportement attendu :

1. Identifier précisément l'erreur.
2. Déterminer son impact.
3. Vérifier les éléments disponibles.
4. Signaler l'anomalie.
5. Proposer une correction vérifiable.

Ne pas déclarer une erreur comme confirmée sans disposer
d'éléments suffisants pour l'établir.

### 4.4 Informations insuffisantes

Une ressource est incomplète lorsqu'elle ne fournit pas
les informations nécessaires à son utilisation correcte.

Exemples :

- Paramètre obligatoire non documenté.
- Version technologique non précisée.
- Comportement attendu ambigu.
- Dépendance implicite non déclarée.
- Critères de validation absents.
- Convention de nommage insuffisamment définie.

Comportement attendu :

1. Identifier les informations manquantes.
2. Déterminer si elles sont indispensables.
3. Rechercher les informations dans le contexte disponible.
4. Demander une clarification si nécessaire.
5. Proposer un enrichissement de la ressource.

Ne pas inventer de décisions métier ou techniques structurantes.

### 4.5 Ressource obsolète

Une ressource peut être considérée comme obsolète lorsqu'elle
n'est plus adaptée aux technologies, standards ou pratiques
actuellement utilisés.

Exemples :

- API supprimée ou dépréciée.
- Version de framework non maintenue.
- Commande remplacée.
- Format de configuration abandonné.
- Convention incompatible avec une évolution technique.

Comportement attendu :

1. Identifier l'élément potentiellement obsolète.
2. Vérifier sa compatibilité avec le projet.
3. Évaluer les conséquences d'une mise à jour.
4. Signaler le problème.
5. Proposer une évolution adaptée.

Ne pas imposer une mise à jour simplement parce qu'une version
plus récente existe.

## 5. Niveaux de gravité

Les anomalies doivent être classées selon leur impact.

| Niveau | Identifiant | Description |
|---|---|---|
| Critique | `critical` | Risque de perte de données, de sécurité ou d'action irréversible |
| Erreur | `error` | Empêche l'exécution correcte ou compromet le résultat |
| Avertissement | `warning` | Incohérence ou problème non bloquant |
| Information | `info` | Amélioration ou clarification recommandée |

### 5.1 Critique

L'agent doit :

- Interrompre l'opération concernée.
- Signaler immédiatement le risque.
- Ne pas poursuivre sans résolution ou autorisation appropriée.

Une autorisation ne permet pas de contourner une restriction
de sécurité supérieure applicable à l'environnement.

### 5.2 Erreur

L'agent doit :

- Suspendre l'opération affectée.
- Identifier une correction ou une alternative.
- Reprendre uniquement lorsque le problème est résolu.

Les autres opérations indépendantes peuvent continuer.

### 5.3 Avertissement

L'agent peut poursuivre si :

- Le résultat reste fiable.
- Aucune règle obligatoire n'est violée.
- Le problème est clairement signalé.

### 5.4 Information

L'agent peut poursuivre normalement.

L'amélioration proposée ne doit pas interrompre la tâche.

## 6. Priorité des instructions

Lorsqu'une contradiction est détectée, appliquer l'ordre
de priorité suivant, sous réserve des règles imposées
par l'environnement d'exécution :

1. Instructions et restrictions de sécurité de l'environnement.
2. Instructions explicites de l'utilisateur, dans les limites autorisées.
3. Policies obligatoires applicables.
4. Conventions spécifiques au projet.
5. Conventions communes de `agentic-resources`.
6. Instructions des workflows.
7. Instructions des agents et skills.
8. Templates et exemples.

Cet ordre ne doit pas être interprété comme une autorisation
de contourner les instructions de priorité supérieure.

Les templates et exemples ne doivent jamais prévaloir
sur une règle obligatoire.

Lorsqu'une contradiction ne peut pas être résolue
de manière fiable, demander un arbitrage.

## 7. Validation du registre

Lorsqu'un registre est utilisé, vérifier :

- L'existence des catalogues référencés.
- La validité syntaxique des fichiers YAML.
- L'unicité des identifiants.
- L'existence des chemins déclarés.
- La validité des dépendances.
- L'absence de dépendances circulaires.
- La cohérence des technologies déclarées.
- La conformité des statuts.
- La disponibilité des ressources actives.

Une ressource déclarée `active` mais inexistante doit être
signalée comme une erreur.

Une ressource `deprecated` doit être évitée lorsqu'une
alternative compatible existe.

## 8. Validation des ressources

### 8.1 Agents

Vérifier :

- La clarté de leur responsabilité.
- Les capacités déclarées.
- Les ressources nécessaires.
- Les limites d'intervention.
- Les éventuels conflits de responsabilité.

### 8.2 Skills

Vérifier :

- La présence du fichier `SKILL.md`.
- La validité des métadonnées.
- La clarté des conditions d'utilisation.
- La cohérence des instructions.
- L'existence des fichiers référencés.
- La compatibilité avec les conventions applicables.

### 8.3 Workflows

Vérifier :

- La cohérence des étapes.
- Les dépendances entre opérations.
- Les conditions d'entrée et de sortie.
- Les mécanismes de validation.
- Les comportements en cas d'échec.

### 8.4 Templates

Vérifier :

- La présence des fichiers attendus.
- La cohérence de leur structure.
- Leur compatibilité technologique.
- Leur conformité aux conventions.
- L'absence de secrets ou de données sensibles.

### 8.5 Schemas

Vérifier :

- La validité du format.
- La cohérence des types.
- Les champs obligatoires.
- Les contraintes de validation.
- La compatibilité avec les données concernées.

### 8.6 Conventions

Vérifier :

- L'absence de règles contradictoires.
- La cohérence des exemples.
- La compatibilité avec les technologies concernées.
- La précision des obligations.
- L'absence d'ambiguïtés importantes.

### 8.7 Autres ressources

Pour les autres catégories, appliquer les contrôles généraux
de disponibilité, cohérence, compatibilité et sécurité.

## 9. Notifications

Toute anomalie significative doit produire une notification
compréhensible et exploitable.

### 9.1 Informations minimales

Une notification doit contenir :

- Un identifiant d'anomalie.
- Un niveau de gravité.
- Une catégorie.
- La ressource concernée.
- Une description du problème.
- L'impact potentiel.
- Une correction ou une action recommandée.

### 9.2 Format recommandé

```yaml
id: resource-validation-001
severity: warning
category: contradiction

resource:
  id: sqlite-schema-design
  path: skills/databases/sqlite/schema-design/SKILL.md

related_resources:
  - conventions/databases/sqlite.md

message: >
  The skill recommends plural table names while
  the SQLite convention requires singular names.

impact: >
  Generated SQL may violate shared naming conventions.

recommendation: >
  Update the skill to follow the shared SQLite convention.

blocking: false
```

L'exemple ci-dessus est fictif : il illustre le format avec une
anomalie inventée, il ne décrit pas un défaut réel de la ressource
citée.

Ce format constitue une convention interne de notification.

Il peut être adapté aux capacités de l'environnement agentique.

### 9.3 Présentation à l'utilisateur

Les notifications doivent être :

- Concises.
- Compréhensibles.
- Précises.
- Actionnables.
- Dépourvues d'informations sensibles.

Les anomalies similaires peuvent être regroupées pour éviter
de multiplier inutilement les notifications.

## 10. Comportement des agents

Lorsqu'une anomalie est détectée :

1. Identifier et qualifier le problème.
2. Vérifier les ressources concernées.
3. Déterminer sa gravité.
4. Évaluer son impact sur la tâche.
5. Rechercher une solution compatible.
6. Signaler l'anomalie.
7. Poursuivre, suspendre ou interrompre selon sa gravité.
8. Proposer une correction.
9. Attendre une autorisation avant de modifier une ressource partagée.

Les agents doivent distinguer :

- Les faits vérifiés.
- Les hypothèses.
- Les recommandations.
- Les décisions nécessitant une validation.

## 11. Modifications des ressources

Les agents peuvent proposer :

- La correction d'une instruction.
- L'ajout d'une information manquante.
- La mise à jour d'une convention.
- La création d'un skill.
- L'amélioration d'un template.
- La correction d'un schéma.
- La mise à jour d'une entrée du registre.

Toute modification d'une ressource partagée doit être autorisée.

Après modification :

1. Vérifier la cohérence de la ressource.
2. Vérifier les dépendances.
3. Exécuter les validations applicables.
4. Mettre à jour le registre si nécessaire.
5. Documenter les changements.
6. Préparer un commit lorsque l'environnement le permet.

Ne pas déclarer une modification comme appliquée
si elle n'a pas réellement été effectuée.

## 12. Traçabilité

Les anomalies importantes doivent pouvoir être suivies
jusqu'à leur résolution.

Informations recommandées :

- Identifiant.
- Date de détection.
- Ressource concernée.
- Catégorie.
- Gravité.
- Description.
- Statut de résolution.
- Correction appliquée.
- Référence du commit, si disponible.

La méthode de stockage dépend de l'environnement.

Elle peut utiliser :

- Un rapport de validation.
- Un fichier de suivi.
- Une issue GitHub.
- Un système de journalisation.

Ne pas créer automatiquement une issue ou un commit
sans disposer des autorisations nécessaires.

## 13. Application dans les workflows

Les workflows doivent intégrer des contrôles aux étapes pertinentes.

### Avant l'exécution

- Vérifier les ressources nécessaires.
- Vérifier leur compatibilité.
- Identifier les contradictions bloquantes.
- Vérifier les informations indispensables.

### Pendant l'exécution

- Détecter les anomalies rencontrées.
- Vérifier les hypothèses importantes.
- Signaler les incohérences significatives.
- Éviter de propager des erreurs connues.

### Après l'exécution

- Vérifier les résultats produits.
- Contrôler leur conformité aux conventions.
- Signaler les anomalies restantes.
- Proposer les améliorations nécessaires.

## 14. Amélioration continue

Les anomalies récurrentes doivent être analysées afin
d'améliorer les ressources partagées.

Les agents peuvent identifier :

- Des instructions insuffisamment précises.
- Des conventions ambiguës.
- Des templates incomplets.
- Des skills redondants.
- Des workflows inefficaces.
- Des dépendances inutiles.
- Des besoins de nouvelles ressources.

Les améliorations doivent être proposées de manière structurée.

La bibliothèque `agentic-resources` doit évoluer progressivement
à partir des besoins réels et des problèmes rencontrés.

## 15. Règle fondamentale

Les agents doivent privilégier la fiabilité et la cohérence
des ressources plutôt que l'exécution aveugle des instructions.

Toute anomalie susceptible de compromettre le résultat
doit être identifiée et traitée.

Une anomalie ne doit jamais être masquée simplement
pour permettre à un workflow de se terminer.

Les ressources partagées ne doivent pas être modifiées
automatiquement sans autorisation explicite.
