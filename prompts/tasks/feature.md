# Prompt — Feature

```text
But : <résultat utilisateur attendu, en une phrase>
Contexte : <domaine, écrans ou endpoints concernés>
Périmètre : <inclus> ; hors périmètre : <exclu explicite>
Critères d'acceptation :
  - <résultat observable 1>
  - <cas limite important>
Contraintes : conventions du projet, tests attendus,
  aucune dépendance nouvelle sans justification.
Livrable : plan présenté brièvement si le périmètre dépasse
  <seuil>, puis exécution enchaînée dans la même session sans
  validation séparée du plan ; diff + tests + compte rendu.
  Blocage seulement si point structurant incomplet/ambigu, action
  sensible/irréversible, écrasement, secret ou paiement réel.
  Pas de push sans feu vert.
```
