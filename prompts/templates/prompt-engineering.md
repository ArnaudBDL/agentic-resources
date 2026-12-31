# Prompts — Ingénierie de prompt (méthode)

Statut : draft / experimental. Méthode régénérée, exemples
génériques. Complète le gabarit de prompt existant
(`gabarit-prompt.md`), ne le remplace pas.

## Principes

- Un objectif vérifiable par prompt ; si deux objectifs, deux
  prompts chaînés avec sortie intermédiaire contrôlable.
- Entrées nommées et bornées (fichiers, extraits, critères),
  jamais « tout le dépôt » sans raison.
- Contraintes explicites : périmètre, interdits (secrets, noms
  de projets réels), format de sortie, langue.
- Exemples génériques courts quand le format est inhabituel ;
  jamais d'exemple copié d'un projet réel.
- Critères d'acceptation observables dans le prompt lui-même,
  pour que la vérification ne dépende pas de l'humeur du modèle.
- Demander les incertitudes et les hypothèses, pas une confiance
  de façade ; repli honnête si la matière manque.
- Versionner les prompts réutilisables comme du code : revue,
  changelog, évaluation avant promotion (voir `evaluations/`).

## Anti-patterns

- Prompt monolithe qui cadre, code, teste et déploie d'un bloc.
- Format de sortie implicite puis parsing fragile.
- Secrets, identifiants réels ou données personnelles collés
  dans le prompt.
- Relancer le même prompt en boucle sans changer les entrées.
