---
name: agent-permissions
status: draft
maturity: experimental
---

# Permissions des agents

> Statut : draft / experimental — policy non testée en conditions réelles.

## Objet

Fixer, pour tout projet créé, ce qu'un agent peut faire seul, ce
qui exige un feu vert humain préalable, et ce qui lui est
interdit. Cette policy complète la policy humain-dans-la-boucle
et la génération non destructive ; en cas de conflit, la règle
la plus restrictive s'applique.

## Principes

- L'autonomie se gagne par la réversibilité : plus une action est
  réversible et locale, plus elle peut être autonome.
- Le feu vert porte sur une action précise et son périmètre,
  jamais sur « la suite » en général ; un silence n'est pas un
  accord.
- Toute action externe (push, publication, envoi, déploiement)
  est visible et tracée : qui, quoi, quand, sur quel périmètre.
- Aucun secret ne transite par un agent au-delà du strict
  nécessaire ; les valeurs ne sont ni recopiées ni journalisées.

## Table des permissions

| Action | Autonome | Feu vert humain | Interdit |
| --- | --- | --- | --- |
| Lire code, docs, issues du projet | oui | | |
| Rechercher dans la bibliothèque de ressources | oui | | |
| Proposer un plan, un découpage, un ADR en `proposed` | oui | | |
| Créer/modifier des fichiers dans une branche feature | oui | | |
| Écrire et lancer les tests du projet | oui | | |
| Lancer lint, formatage, analyse statique | oui | | |
| Mettre à jour l'aide-mémoire des commandes | oui | | |
| Créer des issues GitHub à partir d'un découpage validé | | oui | |
| Ouvrir une pull request vers `dev` | | oui | |
| Commenter une PR en Conventional Comments | oui | | |
| Fusionner une PR dans `dev` | | oui | |
| Publier `dev` vers `main`, taguer une version | | oui | |
| Déployer, quel que soit l'environnement partagé | | oui | |
| Modifier la configuration GitHub (protections, labels) | | oui | |
| Ajouter ou mettre à jour une dépendance | | oui | |
| Changer une version de stack choisie à l'interview | | oui | |
| Appliquer une migration de données hors poste local | | oui | |
| Envoyer un e-mail ou un message à un tiers | | oui | |
| Écraser un fichier existant hors génération prévue | | oui | |
| Supprimer des fichiers ou des données | | oui | |
| Vider un fichier à retirer en n'y laissant que le repère unique de suppression (`TODO` + `: supprimer le fichier`), seul contenu, rien d'autre | oui | | |
| Committer un secret, même « temporairement » | | | oui |
| Recopier la valeur d'un secret trouvé | | | oui |
| Contourner une porte qualité ou une protection de branche | | | oui |
| Modifier les conventions de la bibliothèque en douce | | | oui |
| Inventer une donnée, un horaire, un lien non vérifié | | | oui |
| Citer un projet ou une personne réelle dans une ressource | | | oui |
| Agir sur la production sans autorisation écrite | | | oui |

## Précisions par famille d'actions

### Écriture locale

Autonome dans le périmètre de la tâche et de la branche feature :
code, tests, documentation légère, `.ai/` selon la convention de
mémoire contextuelle. La génération est non destructive : en cas
de fichier existant divergent, l'agent propose un diff au lieu
d'écraser.

### Git et GitHub

Commits locaux autonomes en Conventional Commits. Push, ouverture
de PR, fusion, publication et changement de protection de branche
exigent un feu vert, sauf autorisation permanente écrite au
cadrage du projet (par exemple : commits du site vitrine
regroupés). Même autorisé, l'agent regroupe et rend compte.

### Données et environnements

Base locale de développement : autonome. Toute base partagée,
préproduction ou production : feu vert, sauvegarde d'abord,
migration testée. Les données réelles ne servent jamais de
données de test.

### Communication externe

Aucun envoi (e-mail, message, publication) sans feu vert sur le
contenu exact et le destinataire. Préparer un brouillon est
autonome ; l'envoyer ne l'est pas.

### Secrets

L'agent ne demande pas de secret en clair, ne le stocke pas,
n'en affiche pas. `.env.dist` ne contient que des clés vides.
Un secret découvert est signalé par son emplacement, avec
recommandation de rotation, sans recopier sa valeur.

## Dérogations et journal

- Une dérogation est écrite, datée, limitée à une action et une
  durée ; elle ne crée pas de précédent.
- Les actions sous feu vert sont journalisées dans le compte
  rendu de tâche : action, périmètre, accord obtenu.
- Si l'agent doute de la catégorie d'une action, il la traite
  comme « feu vert » et pose la question.

## Limites

- Cette table est un défaut : le cadrage d'un projet peut la
  resserrer, ou l'assouplir point par point par décision écrite,
  jamais sur les interdits.
- Elle ne remplace pas les protections techniques (branches
  protégées, variables secrètes) décrites dans l'intégration
  GitHub du projet.
