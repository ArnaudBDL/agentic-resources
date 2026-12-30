---
name: jest
description: Met en place et écrit des tests unitaires JavaScript/TypeScript avec Jest ou Vitest, choix fait à l'interview. Utiliser pour tester un module front ou Node. / Sets up Jest or Vitest unit tests, runner chosen in the interview.
status: draft
maturity: experimental
---

# Jest

## Objectif

Des tests unitaires rapides, déterministes et lisibles, avec
le lanceur choisi pour le projet — Jest ou Vitest, tranché à
l'interview selon la stack, jamais migré en douce.

Statut : draft / experimental, non testé sur un projet réel.
Skill de création de projet : il décrit un geste répétable,
pas une architecture complète ni un cours sur l'outil.

## Entrées

- La stack du projet (Angular, Node, Vite, autre) qui oriente
  le choix Jest ou Vitest, et la décision d'interview.
- Les critères d'acceptation ou le module à couvrir.
- `testing-strategy-workflow` (lot 3) pour les niveaux.

Les versions sont celles choisies à l'interview du projet ;
à défaut, placeholder `<version>` et question à l'humain,
jamais une version figée devinée.

## Instructions

1. **Choix d'outil à l'interview** : Vitest si l'outillage est
   déjà Vite/ESM natif, Jest si l'écosystème du projet l'impose
   déjà ; noter la raison dans la doc, ne pas faire coexister
   les deux lanceurs dans le même projet.
2. Configuration minimale versionnée, environnement de test
   explicite (node ou jsdom), seuils de couverture décidés
   avec l'humain, jamais baissés pour passer.
3. Un fichier de test par module, nommé selon la convention
   du projet ; cas nommés en langage métier, structure
   préparer/agir/vérifier lisible.
4. Doubles aux frontières seulement (réseau, horloge, hasard) ;
   ne pas mocker le module testé lui-même.
5. Données fabriquées localement, déterministes ; pas de
   donnée réelle, pas de secret, pas de réseau.
6. Tests instables : isoler, diagnostiquer, corriger ou
   retirer avec ticket — jamais relancer jusqu'à ce que ça passe.
7. Commande de test unique documentée dans l'aide-mémoire,
   reprise telle quelle dans la CI du projet créé.

## Vérification

- La suite ciblée puis complète passe, en local et en CI.
- Un test nouveau échoue si le comportement visé est retiré.
- Aucun test ne dépend de l'ordre ni de l'heure réelle.

Ne jamais annoncer un contrôle réussi s'il n'a pas été exécuté ;
préciser ce qui reste non vérifié et pourquoi.

## Limites

- Ne pas migrer Jest vers Vitest (ou l'inverse) sans
  arbitrage humain tracé.
- Ne pas tester les détails d'implémentation fragiles ;
  tester le comportement observable.
- Snapshots seulement pour des sorties stables et relues ;
  jamais acceptés en aveugle.

- Génération non destructive : diff avant écrasement, feu vert
  humain avant push, publication ou déploiement.
- Aucun secret dans le code ou la configuration versionnée ;
  `.env.example` ne contient que des clés vides.
- Exemples génériques uniquement ; aucun projet réel cité.
- Ne pas ajouter de dépendance sans utilité identifiée et
  alternative écartée en une phrase.

## Résultat attendu

- Le geste décrit est appliqué ou prêt à appliquer, avec les
  fichiers touchés listés.
- Les commandes de vérification et leur résultat sont donnés.
- Les décisions prises, hypothèses et questions restantes
  sont explicites ; le suivi se fait dans GitHub.
