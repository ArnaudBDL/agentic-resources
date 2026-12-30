# Code Review Workflow

## Objectif

Valider un périmètre de travail défini — code, documentation,
génération, configuration — contre la source de vérité du projet :
contexte confirmé, spécifications, décisions acceptées, conventions
et policies applicables.

Une revue constate et classe des écarts. Elle ne devient ni une
refonte, ni une migration, ni une refactorisation sans rapport avec
le périmètre revu, et elle n'applique de corrections que si on le lui
demande explicitement.

## Déclencheurs

- Une tâche passe en `REVIEW` (fonctionnalité, correction, release).
- Demande explicite de revue d'un changement, d'un ensemble de
  fichiers ou de la cohérence du projet.
- Avant une livraison ou un commit important.

## Entrées

- Le périmètre revu : fichiers, changements ou tâche concernés.
- Le contexte du projet : identité, cadrage, architecture, stack
  déclarée, risques connus.
- Les arbitrages ouverts et les décisions acceptées.
- Les conventions et skills applicables au périmètre.
- La spécification et la tâche kanban liées, quand elles existent.

## Phases

### Phase 1 — Définir le périmètre

1. Si la tâche identifie des fichiers ou des changements, revoir ce
   périmètre et les documents directement affectés ; ne pas élargir
   sans dépendance concrète.
2. Si aucun périmètre n'est identifié, mener une revue de cohérence
   de l'ensemble du projet et le dire explicitement.
3. Énoncer ce qui ne sera pas revu : une zone non revue n'est jamais
   présentée comme valide.

### Phase 2 — Établir la référence

1. Lire le contexte, la gouvernance, les décisions et les skills
   applicables au périmètre.
2. Identifier la structure et le comportement attendus, avec leur
   source : spec, décision, convention, tâche.
3. Repérer les arbitrages ouverts qui touchent le périmètre : ils
   bornent ce que la revue peut conclure.

### Phase 3 — Comparer et constater

1. Comparer le travail revu aux règles applicables, point par point.
2. Consigner des constats factuels, avec des localisations précises
   (fichier, section, fonction ou symbole).
3. Classer chaque constat par sévérité (voir ci-dessous) et séparer
   corrections déterministes et arbitrages requis.
4. Ne pas appliquer de correction sans demande explicite ; quand des
   corrections sont demandées et appliquées, revérifier chaque zone
   modifiée.

### Phase 4 — Conclure

1. Produire le rapport de revue (voir Sorties), findings groupés par
   sévérité, groupes vides omis.
2. Donner un verdict explicite : validé, validé avec réserves
   tracées, ou non validé tant que des findings `BLOCKING` ou
   `MAJOR` subsistent.
3. Si des changements ont été appliqués à la demande, proposer un
   commit focalisé en ajout sélectif, contrôle secrets avant commit.

## Checklist de revue

Vérifier, selon le périmètre :

- cohérence avec le contexte confirmé du projet ;
- alignement stack et architecture, frontières de couches respectées ;
- respect des conventions et skills applicables ;
- conformité aux décisions acceptées ;
- arbitrages ouverts traités comme ouverts, jamais comme des faits
  confirmés ; aucun arbitrage abandonné réintroduit ;
- aucun fait de projet inventé, aucune exigence non sourcée ;
- spécifications : exigences confirmées, sections requises,
  identifiants stables, questions ouvertes non résolues en silence,
  pas de doublon de périmètre entre specs ;
- kanban : colonnes et propriétés supportées uniquement, identifiants
  uniques, fichiers de détail existants, aucune tâche issue d'un
  arbitrage ouvert, le board ne remplace pas les specs ;
- validité des références de fichiers et cohérence du nommage ;
- documentation alignée sur le comportement réel ;
- informations dupliquées et références obsolètes ;
- changements hors du périmètre demandé ;
- risques : identifiants stables, valeurs supportées, ancrage dans le
  contexte confirmé, pas de risque transformé en tâche sans passage
  par le kanban ni en arbitrage sans référence ;
- secrets : aucun secret, identifiant ou donnée personnelle dans le
  périmètre revu, y compris journaux et exemples.

## Sévérités

Trois niveaux, utilisés de façon cohérente dans toute la bibliothèque.
N'attribuer aucune sévérité sans décrire l'impact concret.

### BLOCKING

Le problème empêche l'exécution, la génération ou l'utilisation
correcte du projet.

Exemples : syntaxe générée invalide ; fichier obligatoire manquant ;
référence à un fichier requis qui ne peut pas exister ; structure
incompatible avec une convention acceptée ; secret exposé ;
critère d'acceptation principal non satisfait.

### MAJOR

Le problème crée une contradiction, une structure invalide ou un
risque significatif, sans empêcher nécessairement l'exécution
immédiate.

Exemples : contradiction entre contexte et implémentation ;
violation d'une décision d'architecture acceptée ; arbitrage ouvert
traité comme un fait confirmé ; arbitrage abandonné réintroduit ;
structure de kanban ou de spécification non supportée ; comportement
simulé présenté comme final.

### MINOR

Le problème crée une incohérence limitée, une ambiguïté ou un coût de
maintenance borné.

Exemples : formulation obsolète ; documentation de dossier
incomplète ; terminologie incohérente sans impact fonctionnel ;
duplication mineure.

## Format de finding

Chaque finding contient exactement ces champs :

```text
Sévérité : BLOCKING | MAJOR | MINOR
Localisation : fichier, et si possible section, fonction ou symbole
Constat : ce qui est observé, factuellement
Preuve : l'élément qui l'établit (extrait, référence, règle applicable)
Correction requise : ce qui doit changer, ou l'arbitrage à obtenir
```

Un constat sans preuve n'est pas un finding : c'est une question, à
poser comme telle. Une correction requise qui suppose un choix non
tranché est formulée comme arbitrage, pas comme instruction.

## Corrections déterministes et arbitrages

Une correction est **déterministe** quand elle est directement exigée
par un document de contexte confirmé, une décision acceptée, une
règle de gouvernance obligatoire, un skill applicable ou une
convention établie du projet. Elle ne peut être appliquée que si
l'utilisateur demande explicitement des modifications.

Un **arbitrage humain** est requis quand plusieurs solutions valides
existent, que le contexte est incomplet, qu'un arbitrage ouvert
couvre le sujet, ou que la correction changerait le périmètre,
l'architecture ou invaliderait une décision acceptée. Ces cas ne sont
jamais résolus en silence ; ils sont consignés dans le document
d'arbitrages du projet uniquement si c'est explicitement demandé.

## Règles de modification pendant une revue

Quand des corrections sont demandées :

- modifier uniquement les défauts confirmés ;
- préserver les décisions validées et le code sans rapport ;
- éviter les réécritures larges et les améliorations non demandées ;
- lister chaque fichier modifié ;
- revérifier chaque zone modifiée après correction ;
- laisser les arbitrages non résolus inchangés.

## Sorties

- Le périmètre revu, et explicitement ce qui ne l'a pas été.
- Les éléments validés.
- Les findings factuels groupés par sévérité, au format ci-dessus.
- Les arbitrages requis, séparés des corrections déterministes.
- Le verdict : validé, validé avec réserves, ou non validé.
- Si des changements ont été appliqués : la liste des fichiers
  modifiés et le commit focalisé proposé.
