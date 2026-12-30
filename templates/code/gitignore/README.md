# Modèle .gitignore universel

Fichier modèle : `.gitignore`, dans ce répertoire.

C'est le `.gitignore` de référence à installer à la racine de
chaque projet, dès son initialisation, quelle que soit la stack.
Il couvre, par sections commentées : système, agents IA,
archives, sauvegardes, systèmes d'exploitation, éditeurs et IDE,
certificats, secrets et configuration, journaux, runtime,
fichiers temporaires, bases de données et données locales, build
et distribution, dépendances, tests et caches, Docker, et les
langages et frameworks du plan de la bibliothèque.

Règles d'usage :

- L'installer tel quel à la racine du projet cible, sous le nom
  `.gitignore`, avant le premier commit.
- Ne pas le réduire à la seule stack du projet : sa largeur est
  voulue, elle évite les oublis quand le projet grandit ou change
  d'outils.
- Les ajouts propres au projet se font à la fin du fichier, dans
  une section locale clairement marquée, sans modifier les
  sections de référence.
- Il complète la policy d'hygiène des secrets
  (`policies/security/secrets-hygiene.md`) et le scan pré-commit
  (`skills/tooling/git/pre-commit-secret-scan/SKILL.md`) : le
  `.gitignore` empêche l'ajout accidentel, il ne remplace ni la
  rotation ni le scan.

La convention qui rend ce fichier obligatoire est
`conventions/general/gitignore.md`.
