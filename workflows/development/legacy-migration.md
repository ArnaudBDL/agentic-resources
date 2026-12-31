# Workflow — Migration legacy

Statut : draft / experimental. Reprise d'un projet existant :
inventorier avant de toucher, extraire les règles métier,
migrer par tranches vérifiables, jamais de réécriture big-bang
sans décision humaine explicite.

## Déclencheurs

Reprise client, refonte, changement de stack, fin de vie d'une
version, dette bloquante documentée.

## Entrées

- Accès lecture au code et à la documentation existants,
  environnement de test, sauvegarde vérifiée avant tout.
- Recadrage préalable (workflow project-reframing) si le
  contexte du projet n'est pas écrit.

## Phases

1. **Inventaire** (gabarit legacy-inventory) : stack et versions
   réelles, dépendances, intégrations externes, données,
   comptes et secrets (inventaire sans valeurs, rotation si
   exposition), zones mortes.
2. **Règles métier extraites** : comportement observable et
   tests de caractérisation sur les parcours critiques avant
   modification ; ce qui n'est pas testé est marqué incertain.
3. **Risques et dette** (gabarit legacy-risk-plan) : sécurité,
   données personnelles, dépendances abandonnées, coûts.
4. **Plan par tranches** : ordre par risque décroissant et
   valeur, chaque tranche livrable et réversible, critères
   d'acceptation observables, tâches GitHub.
5. **Exécution** : branches feature → dev → stage → main,
   publication sur feu vert humain, sauvegardes chiffrées
   testées avant bascule de données.
6. **Bascule et clôture** : fenêtre, retour arrière préparé,
   surveillance, suppression de l'ancien seulement après
   validation humaine.

## Gates

- Aucune suppression de données ni d'ancien système sans feu
  vert humain explicite.
- Aucun secret repris tel quel : rotation à la reprise.
- Incertitudes dites dans le rapport, jamais comblées par
  invention.
