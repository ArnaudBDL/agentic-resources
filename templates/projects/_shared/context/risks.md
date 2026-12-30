# Risques

Ce document suit les risques **confirmés** du projet, identifiés
à partir de son contexte réel.

Un risque n'est pas un résultat acquis. Ne pas utiliser ce
document pour des décisions ouvertes (→ `open-arbitrations.md`),
des tâches d'implémentation (→ kanban) ou des inquiétudes
génériques non confirmées.

## Actifs

Aucun pour l'instant.

## Fermés

Aucun pour l'instant. Un risque fermé n'est jamais supprimé : il
est daté et motivé.

## Format d'un risque

### RISK-XXX — Titre du risque

- domaine : scope / product / design / engineering / security /
  delivery / operations / compliance
- impact : low / medium / high / critical
- probabilité : low / medium / high
- atténuation : ce qui est fait ou prévu pour réduire le risque
- déclencheur : le signal observable qui dira que le risque se
  réalise
- fichiers liés : documents ou dossiers concernés

## Règles

- N'enregistrer que des risques identifiés depuis le contexte
  confirmé du projet.
- Garder des identifiants uniques et stables.
- Ne pas utiliser les risques comme arbitrations ouvertes, ni
  comme tâches d'implémentation.
- Ne pas inventer de risques génériques « au cas où ».
- Déplacer un risque résolu d'« Actifs » vers « Fermés », daté.
- Créer une tâche kanban quand une atténuation confirmée exige
  une implémentation.
- Créer une arbitration ouverte quand l'atténuation exige un
  choix non tranché.
- Créer ou mettre à jour un ADR quand la réponse au risque
  produit une décision durable et structurante.
