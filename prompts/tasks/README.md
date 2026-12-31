# Task Prompts

Prompts types pour cadrer une tâche d'agent : feature, correctif, revue.

Statut : draft / experimental, non testé sur un projet réel.
Ressource de création de projet : à copier puis adapter,
jamais à appliquer en écrasant un existant sans diff et
feu vert humain.

## Usage

Copier le prompt adapté, remplir les champs entre chevrons,
et le donner à l'agent du projet. Un bon prompt de tâche dit
le but, le périmètre, les critères d'acceptation et ce qui
est hors sujet ; le suivi reste dans GitHub.

## Racine de projet imposée

```text
.git/    historique et configuration Git
.ai/     notes de travail de l'agent
app/    l'application, mono (apps/<nom>/ si multi justifié)
docker/  services et environnements
docs/    documentation, aide-mémoire de commandes
```

Cette ressource se place dans cette racine sans la contredire ;
si le projet cible a déjà une organisation cohérente différente,
signaler l'écart et demander un arbitrage plutôt que déplacer.

## Structure fournie

```text
prompts/tasks/
  README.md          ce fichier
  feature.md         demander une feature
  bugfix.md          demander un correctif
  review.md          demander une revue
```

## Placeholders et versions

Les versions de stack sont choisies à l'interview du projet.
Tant qu'elles ne sont pas tranchées, écrire `<version>` dans
les fichiers copiés et poser la question ; ne jamais figer
une version devinée. Remplacer aussi `<projet>`, `<service>`
et les noms génériques par ceux du projet réel, dans le
projet seulement — cette ressource reste générique.

## Décisions d'interview

- Qui valide le résultat et à quel moment (feu vert).
- Niveau d'autonomie accordé : proposer ou appliquer.
- Environnement visé ; production toujours avec feu vert.

## Commandes

- Relire le prompt rempli avant de l'envoyer.
- Vérifier que les critères d'acceptation sont observables.
- Lier la tâche GitHub correspondante.

Reporter les commandes retenues dans l'aide-mémoire de
commandes du projet (`docs/`), une par ligne avec leur effet.

## Limites

- Aucun secret ni donnée personnelle dans un prompt.
- Un prompt ne vaut pas feu vert pour publier ou déployer.
- Exemples génériques ; adapter au projet dans le projet.

- Aucun secret dans les fichiers copiés ; `.env.dist` ne
  contient que des clés vides.
- Génération non destructive : diff avant écrasement, fichier
  à retirer vidé en n'y laissant que le repère unique de
  suppression (`TODO` + `: supprimer le fichier`), seul
  contenu, rien d'autre, pas supprimé.
- Feu vert humain avant push, publication ou déploiement.
- Exemples génériques uniquement ; aucun projet réel cité.
- Suivi des tâches dans GitHub, visible dans l'éditeur.
