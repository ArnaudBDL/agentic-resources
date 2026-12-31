# Database Code Templates

Snippets base de données : migration, schéma initial, index, données de départ, sauvegarde.

Statut : draft / experimental, non testé sur un projet réel.
Ressource de création de projet : à copier puis adapter,
jamais à appliquer en écrasant un existant sans diff et
feu vert humain.

## Usage

Copier le snippet adapté au moteur choisi à l'interview
(PostgreSQL par défaut pour du relationnel, MongoDB si le
documentaire est justifié, SQLite pour du local léger), puis
l'éprouver sur une copie avant tout environnement partagé.
La conception d'ensemble relève de `database-designer-agent`.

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
snippets/
  migration.md    migration versionnée et réversible
  user-entity.md  entité User imposée (login e-mail, mémo)
  indexes.md      index déduits des requêtes
  seed.md         données de départ séparées du schéma
  backup.md       sauvegarde et restauration essayée
```

## Placeholders et versions

Les versions de stack sont choisies à l'interview du projet.
Tant qu'elles ne sont pas tranchées, écrire `<version>` dans
les fichiers copiés et poser la question ; ne jamais figer
une version devinée. Remplacer aussi `<projet>`, `<service>`
et les noms génériques par ceux du projet réel, dans le
projet seulement — cette ressource reste générique.

## Décisions d'interview

- Moteur et version (`<version>`) ; hébergement et sauvegarde.
- Comptes utilisateurs ou non ; si oui, entité User imposée.
- Données sensibles, durée de conservation, niveau ASVS/NIST.

## Commandes

- Appliquer les migrations sur une base vide, puis les rejouer.
- Tester les contraintes (unicité du login, clés étrangères).
- Essayer une restauration depuis sauvegarde, datée.

Reporter les commandes retenues dans l'aide-mémoire de
commandes du projet (`docs/`), une par ligne avec leur effet.

## Limites

- Aucune migration en production sans feu vert humain.
- Un retrait de colonne se fait en deux temps.
- Jamais de donnée réelle dans les données de départ.

- Aucun secret dans les fichiers copiés ; `.env.dist` ne
  contient que des clés vides.
- Génération non destructive : diff avant écrasement, fichier
  à retirer vidé en n'y laissant que le repère unique de
  suppression (`TODO` + `: supprimer le fichier`), seul
  contenu, rien d'autre, pas supprimé.
- Feu vert humain avant push, publication ou déploiement.
- Exemples génériques uniquement ; aucun projet réel cité.
- Suivi des tâches dans GitHub, visible dans l'éditeur.
