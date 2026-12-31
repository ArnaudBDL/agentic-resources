# MCP Configurations

Configurations types de serveurs MCP, au périmètre minimal et sans secret versionné.

Statut : draft / experimental, non testé sur un projet réel.
Ressource de création de projet : à copier puis adapter,
jamais à appliquer en écrasant un existant sans diff et
feu vert humain.

## Usage

Point de départ pour brancher un serveur MCP à
l'environnement de l'agent ou au projet, selon `mcp-skill` :
justifier le besoin, limiter le périmètre, épingler la
version, documenter le retrait. Aucune configuration fournie
ici ne contient de secret ni d'accès réel.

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
mcp/
  configurations/
    README.md        ce fichier : principes et gabarit
```

Gabarit générique à adapter dans le projet :

```json
{
  "servers": {
    "<nom>": {
      "command": "<commande>",
      "args": ["<argument>"],
      "env": { "<VARIABLE>": "${<VARIABLE>}" }
    }
  }
}
```

Les valeurs viennent de l'environnement, jamais du fichier.

## Placeholders et versions

Les versions de stack sont choisies à l'interview du projet.
Tant qu'elles ne sont pas tranchées, écrire `<version>` dans
les fichiers copiés et poser la question ; ne jamais figer
une version devinée. Remplacer aussi `<projet>`, `<service>`
et les noms génériques par ceux du projet réel, dans le
projet seulement — cette ressource reste générique.

## Décisions d'interview

- Quel serveur, pour quel geste, quelle alternative écartée.
- Périmètre : lecture seule par défaut, dossiers limités.
- Version épinglée (`<version>`) et responsable des mises à jour.

## Commandes

- Charger la configuration et lister les outils exposés.
- Éprouver chaque outil sur un cas anodin.
- Vérifier qu'aucun secret n'apparaît dans le dépôt.

Reporter les commandes retenues dans l'aide-mémoire de
commandes du projet (`docs/`), une par ligne avec leur effet.

## Limites

- Ne pas brancher un serveur inconnu sans signaler le risque.
- Retirer les serveurs d'essai après l'essai.
- Toute action externe irréversible via MCP : feu vert humain.

- Aucun secret dans les fichiers copiés ; `.env.dist` ne
  contient que des clés vides.
- Génération non destructive : diff avant écrasement, fichier
  à retirer vidé en n'y laissant que le repère unique de
  suppression (`TODO` + `: supprimer le fichier`), seul
  contenu, rien d'autre, pas supprimé.
- Feu vert humain avant push, publication ou déploiement.
- Exemples génériques uniquement ; aucun projet réel cité.
- Suivi des tâches dans GitHub, visible dans l'éditeur.
