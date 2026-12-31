# Docker Integration

Intégration Docker d'un projet : services, environnements, images épinglées, reverse-proxy.

Statut : draft / experimental, non testé sur un projet réel.
Ressource de création de projet : à copier puis adapter,
jamais à appliquer en écrasant un existant sans diff et
feu vert humain.

## Usage

Placer les définitions dans `docker/` à la racine imposée,
un service par responsabilité, mêmes noms partout. Sert de
point de départ à `devops-agent` ; les skills
`docker-project-layout-skill` et
`docker-compose-environments-skill` portent le geste détaillé.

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
docker/
  compose.yaml          services communs
  compose.dev.yaml      surcharges développement
  compose.prod.yaml     surcharges production (sans secret)
  <service>/Dockerfile  une image par service construit
```

Squelette décrit, pas fourni prêt à l'emploi : les services
réels dépendent de la stack choisie à l'interview.

## Placeholders et versions

Les versions de stack sont choisies à l'interview du projet.
Tant qu'elles ne sont pas tranchées, écrire `<version>` dans
les fichiers copiés et poser la question ; ne jamais figer
une version devinée. Remplacer aussi `<projet>`, `<service>`
et les noms génériques par ceux du projet réel, dans le
projet seulement — cette ressource reste générique.

## Décisions d'interview

- Services nécessaires (application, base, cache, file) et
  versions épinglées (`<version>`, jamais `latest` en prod).
- Environnements visés et qui déploie, avec quel feu vert.
- Reverse-proxy et TLS : `nginx-reverse-proxy-skill`.

## Commandes

- `docker compose config` pour valider chaque environnement.
- Démarrage local complet et contrôle de santé vert.
- Journaux consultés sans secret affiché.

Reporter les commandes retenues dans l'aide-mémoire de
commandes du projet (`docs/`), une par ligne avec leur effet.

## Limites

- Aucun secret dans les fichiers Compose versionnés ;
  `.env.dist` clés vides, valeurs hors dépôt.
- Aucun port de base de données exposé publiquement par défaut.
- Déploiement production : feu vert humain obligatoire.

- Aucun secret dans les fichiers copiés ; `.env.dist` ne
  contient que des clés vides.
- Génération non destructive : diff avant écrasement, fichier
  à retirer vidé en n'y laissant que le repère unique de
  suppression (`TODO` + `: supprimer le fichier`), seul
  contenu, rien d'autre, pas supprimé.
- Feu vert humain avant push, publication ou déploiement.
- Exemples génériques uniquement ; aucun projet réel cité.
- Suivi des tâches dans GitHub, visible dans l'éditeur.
