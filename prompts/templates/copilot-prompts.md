# Prompts — Fichiers prompt Copilot / VS Code

Statut : draft / experimental. Déclinaison de la méthode
d'ingénierie de prompt pour l'assistant de l'éditeur.

## Règles

- La ressource canonique reste neutre dans la bibliothèque ;
  le fichier `.github/prompts/*.prompt.md` du projet créé est
  une projection générée, régénérable, jamais la source unique.
- Un fichier par tâche récurrente (feature, bugfix, review),
  frontmatter de l'outil, entrées déclarées, critères
  d'acceptation repris des prompts de tâche existants.
- Pointer vers les copies locales des conventions/skills du
  projet plutôt que recopier leurs règles dans le prompt
  (source unique de vérité, pas de dérive).
- Aucun secret, aucun nom de projet tiers, exemples génériques.
- Tester le prompt sur une tâche bornée avant de le déclarer
  fiable ; noter la version de l'outil au moment du test.
