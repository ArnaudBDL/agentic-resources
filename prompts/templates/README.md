# Prompts : gabarits réutilisables

> Statut : draft / experimental, non éprouvé. À valider sur un premier usage réel.

Comment écrire et ranger les gabarits de prompts réutilisables de la bibliothèque :
objectif vérifiable, entrées nommées, contraintes explicites, format de sortie borné
et vérification humaine prévue dès la rédaction.

## Principes
- Un gabarit sert une tâche précise ; les prompts fourre-tout produisent des sorties inutilisables.
- Les entrées sont nommées et typées ; aucun contexte implicite supposé connu.
- Le format de sortie est décrit exactement, longueur bornée.
- Chaque gabarit dit comment vérifier le résultat ; sans vérification, pas de réutilisation.

## Structure d'un gabarit
- Rôle : qui doit être l'agent pour cette tâche, en une phrase.
- Objectif : le résultat attendu, formulé de façon vérifiable.
- Entrées : liste nommée, avec format et source de chacune.
- Contraintes : périmètre, interdits, conventions applicables, garde-fous.
- Format de sortie : structure, ordre, longueur ; exemples génériques si utile.
- Vérification : contrôles humains avant usage du résultat.

## Règles de rédaction
- Exemples toujours génériques : aucun projet, dépôt ou personne réel cité.
- Aucun secret ni donnée personnelle dans un gabarit ou ses exemples.
- Demander explicitement de signaler ce qui manque plutôt que d'inventer.
- Versionner les gabarits comme du code ; un changement de comportement se note dans le changelog.

## Usage
- Copier le gabarit, remplir les entrées, relire avant envoi.
- Conserver les prompts qui ont bien ou mal fonctionné avec leur contexte, pour améliorer le gabarit.
- Un gabarit éprouvé plusieurs fois peut être promu hors draft, sur décision humaine.

## Limites
- Un gabarit ne garantit pas la qualité de la sortie ; la vérification reste obligatoire.
- Draft : éprouver sur des tâches réelles avant de multiplier les gabarits.

## Exemple générique
- Gabarit « résumer un compte rendu » : entrées nommées, sortie en cinq rubriques bornées.
- Contrainte explicite : signaler les décisions absentes plutôt que les inventer.
- Vérification : relecture humaine des noms, dates et décisions avant diffusion.
- Après trois usages réussis, gabarit candidat à promotion sur décision humaine.

## Erreurs fréquentes
- Appliquer ce cadre mécaniquement sans l'adapter au risque et à la taille du projet.
- Sauter la vérification parce que le premier essai semblait bon.
- Laisser les écarts non tracés : ils se répètent au projet suivant.
- Promouvoir hors draft sans essai réel ni décision humaine.

## Promotion hors draft
- Éprouver sur un premier usage réel et consigner les écarts.
- Corriger ce document avant de le généraliser.
- Promotion sur décision humaine, statut mis à jour dans le registry.

## Mise en place dans un projet créé
- Copier les gabarits fournis dans le projet (`.ai/` pour le travail d'agent, `docs/` pour la documentation légère).
- Adapter les placeholders au projet pendant l'interview de cadrage ; ne rien laisser en `<...>` sans le signaler.
- Brancher le suivi dans GitHub : une tâche par lot, critères d'acceptation écrits.
- Respecter la racine imposée (.git/.ai/apps/docker/docs) et l'architecture du starter retenu.
- Versions des outils en placeholder `<version>` jusqu'à l'interview, puis épinglées dans les manifestes.
- Feu vert humain avant tout push, déploiement ou publication qui découle de ce cadre.

## Vérification
- Relire le résultat produit avec les critères écrits avant de commencer.
- Lancer les tests et le build du projet créé ; consigner ce qui n'a pas pu être vérifié.
- Vérifier qu'aucun secret ni donnée réelle n'a été introduit dans le dépôt.
- Mettre à jour `docs/commands.md` si une commande du quotidien a changé.
- Noter les écarts par rapport à ce cadre et leur motif, dans `.ai/` ou en MADR si l'architecture est touchée.
- Faire relire par l'humain tout point qui engage la sécurité, les données ou la publication.
