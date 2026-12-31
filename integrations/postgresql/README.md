# PostgreSQL Integration

Intégration PostgreSQL d'un projet : connexion, migrations, sauvegarde, rôles.

Statut : draft / experimental, non testé sur un projet réel.
Ressource de création de projet : à copier puis adapter,
jamais à appliquer en écrasant un existant sans diff et
feu vert humain.

## Usage

Brancher PostgreSQL comme base relationnelle par défaut du
projet : service Docker en local, connexion par variables
d'environnement, migrations versionnées. La conception du
schéma relève de `database-designer-agent`, les règles du
moteur de `postgresql-convention` et `postgresql-skill` (lot 1).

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
docker/            service postgresql (version <version>)
app/              configuration de connexion par environnement (mono ; apps/<nom>/ en multi)
docs/              sauvegarde, restauration, rôles
.env.dist          clés vides : hôte, port, base, utilisateur
```

## Placeholders et versions

Les versions de stack sont choisies à l'interview du projet.
Tant qu'elles ne sont pas tranchées, écrire `<version>` dans
les fichiers copiés et poser la question ; ne jamais figer
une version devinée. Remplacer aussi `<projet>`, `<service>`
et les noms génériques par ceux du projet réel, dans le
projet seulement — cette ressource reste générique.

## Décisions d'interview

- Version PostgreSQL (`<version>`) et hébergement par
  environnement ; qui administre la production.
- Sauvegarde : fréquence, rétention, essai de restauration.
- Données sensibles et niveau ASVS/NIST retenu.

## Commandes

- Démarrer le service local et appliquer les migrations.
- Tester les contraintes et l'unicité du login e-mail.
- Essayer une restauration sur une base jetable.

Reporter les commandes retenues dans l'aide-mémoire de
commandes du projet (`docs/`), une par ligne avec leur effet.

## Limites

- Rôles séparés : application (droits limités), migration,
  lecture pour diagnostic ; jamais le superutilisateur en app.
- Aucun mot de passe dans le dépôt ni les journaux.
- Migration ou restauration en production : feu vert humain.

- Aucun secret dans les fichiers copiés ; `.env.dist` ne
  contient que des clés vides.
- Génération non destructive : diff avant écrasement, fichier
  à retirer vidé en n'y laissant que le repère unique de
  suppression (`TODO` + `: supprimer le fichier`), seul
  contenu, rien d'autre, pas supprimé.
- Feu vert humain avant push, publication ou déploiement.
- Exemples génériques uniquement ; aucun projet réel cité.
- Suivi des tâches dans GitHub, visible dans l'éditeur.
