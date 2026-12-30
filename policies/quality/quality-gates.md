---
name: quality-gates
status: draft
maturity: experimental
---

# Portes qualité

> Statut : draft / experimental — policy non testée en conditions réelles.

## Objet

Définir les conditions minimales qu'un changement doit remplir
pour franchir chaque étape du GitFlow maison d'un projet créé :
branche feature → `dev` → `main` (publication). Une porte non
franchie bloque l'étape ; on ne « passe outre » que par dérogation
écrite, datée et limitée dans le temps.

## Principes

- Les portes sont automatisées quand c'est possible (CI du projet
  créé), humaines quand le jugement compte (relecture, feu vert).
- Les seuils sont fixés au cadrage, proportionnés au risque, et
  révisés par décision écrite, jamais abaissés en silence pour
  faire passer une PR.
- Un échec de porte est une information, pas une faute : on
  corrige, ou on déroge en le documentant.
- Cette policy ne crée ni CI ni script dans le dépôt de
  ressources ; elle décrit ce que le projet créé met en place.

## Porte 1 : avant ouverture de la PR

- Le code compile ou s'interprète sans erreur sur la stack du
  projet, aux versions choisies à l'interview (`<version>`).
- Lint et formatage conformes aux conventions ; SCSS compilé
  sans avertissement bloquant quand le projet l'utilise.
- Tests unitaires et d'intégration de la zone touchée verts.
- Aucun secret dans le diff ; scan de secrets avant commit passé ;
  `.env.example` à clés vides seulement.
- Messages de commit en Conventional Commits, issue liée.

## Porte 2 : fusion dans dev

- CI du projet verte sur la PR : tests, lint, analyse statique
  si la stack la prévoit.
- Relecture approuvée selon le processus de relecture ; aucun
  commentaire `(blocking)` ouvert.
- Relecture sécurité effectuée si la PR touche authentification,
  entité User (login e-mail unique, mémo anti-phishing, genre
  optionnel), configuration ou données sensibles ; niveau ASVS
  retenu au cadrage respecté.
- Critères d'acceptation de l'issue couverts et vérifiables ;
  tests ajoutés pour les comportements nouveaux, test de
  non-régression pour tout bug corrigé.
- Documentation légère à jour : aide-mémoire des commandes si
  une commande change, ADR si une décision d'architecture est
  prise, layouts/composants partagés documentés si leur contrat
  évolue.
- Aucune régression de couverture sur les zones critiques au-delà
  du seuil plancher fixé au cadrage, quand un tel seuil existe.

## Porte 3 : publication dev vers main

- Suite complète verte, y compris tests de bout en bout des
  parcours critiques, sur l'environnement de préproduction s'il
  existe.
- Version SemVer incrémentée selon la nature des changements,
  changelog à jour et relisible par un non-développeur.
- Migrations de données testées en aller (et retour quand la
  stack le permet), sauvegarde prévue avant application.
- Feu vert humain explicite pour publier ; aucun déploiement
  automatique en production sans autorisation du projet.
- Notes de publication : nouveautés, correctifs, changements
  incompatibles, actions requises des utilisateurs.

## Dérogations

- Une dérogation précise : la porte concernée, la raison, le
  risque accepté, la date d'expiration et l'issue de suivi.
- Elle est consignée dans la PR et, si elle engage le projet,
  dans `docs/`. Une dérogation expirée bloque la publication
  suivante jusqu'à régularisation.
- Jamais de dérogation sur : secret commité non roté, faille
  critique connue, perte de données possible sans sauvegarde.

## Mesure et revue

- Indicateurs suivis sans obsession : taux d'échec CI, PR
  rouvertes après fusion, bugs échappés en production, délais
  de relecture.
- Revue des portes à chaque jalon : seuils trop lâches qui
  laissent passer des défauts, ou trop stricts qui bloquent sans
  valeur, sont ajustés par décision écrite.

## Limites

- Les portes réduisent le risque, elles ne garantissent pas
  l'absence de défaut.
- Un projet très petit peut fusionner les portes 1 et 2 si le
  cadrage le décide explicitement ; la porte 3 et le feu vert
  humain avant publication demeurent.
