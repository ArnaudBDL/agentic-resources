# Gabarits de contexte de projet

## Rôle

Ces gabarits sont le point de départ du dossier
`00-META/context/` d'un projet initialisé depuis
`agentic-resources`. Ils sont remplis pendant l'interview
d'initialisation (agent `project-interview`) : d'abord le cadrage,
puis l'interview technique.

Ce sont des gabarits génériques : aucun nom de projet, aucune
stack, aucun fait d'exemple. Tout ce qui ressemble à un fait doit
venir de l'humain qui cadre le projet — règle de non-invention.

## Les fichiers

| Fichier | Contenu | Rempli quand |
|---|---|---|
| `identity.md` | nom, slug, description, mission, audience | début du cadrage |
| `vision.md` | direction produit, valeur, périmètre, réussite | cadrage |
| `framing.md` | confirmé / non confirmé, statut, décisions manquantes | cadrage, mis à jour en continu |
| `open-arbitrations.md` | décisions non tranchées, datées | dès qu'une question reste ouverte |
| `risks.md` | risques confirmés du projet | cadrage, puis en continu |
| `architecture.md` | architecture découlant du profil | après l'interview technique |
| `stack.yml` | profil technique machine (schéma `project-profile`) | interview technique |
| `AGENTS.md` | point d'entrée des agents du projet (à installer à la racine) | initialisation |

## Mode d'emploi

1. Copier les gabarits dans `00-META/context/` du projet (et
   `AGENTS.md` à la racine), sans écraser un fichier existant :
   appliquer `policies/non-destructive-generation.md` et rapporter
   créés/préservés.
2. Remplacer chaque `TODO` par une réponse confirmée, ou le
   transformer en arbitration ouverte datée. Un `TODO` silencieux
   qui survit au cadrage est un défaut.
3. Garder `stack.yml` conforme à
   `schemas/projects/project-profile.schema.json` : c'est le
   contrat machine qui permet la complétion sans réinterview.
4. Mettre à jour ces documents dans le même cycle que les
   décisions : un contexte périmé trompe les agents plus qu'une
   absence de contexte.
5. Aucun secret, aucun compte, aucune URL interne sensible dans
   ces fichiers : ils sont versionnés avec le projet.
