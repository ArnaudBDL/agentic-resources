# Template — Application desktop Electron

> Statut : draft / experimental — starter non testé. À valider sur un
> projet réel avant de le considérer comme fiable. Aucune version n'est
> figée : tous les `<version>` se remplacent à l'interview de cadrage.

Starter d'application desktop Electron durci par défaut :
`contextIsolation` activé, `nodeIntegration` désactivé, sandbox activée,
IPC en liste blanche via preload, et serveur local éventuel lié
uniquement à `127.0.0.1`. Le renderer ne touche jamais directement au
système.

## Arborescence du squelette

```text
package.json
src/main/{main.ts,local-server.ts}
src/preload/preload.ts
src/shared/ipc-channels.ts
src/renderer/{index.html,renderer.ts,styles.scss}
```

## Architecture imposée

- `src/main/` : processus principal (fenêtre, IPC, serveur local).
- `src/preload/` : pont minimal exposé au renderer, une fonction par
  canal autorisé, jamais `ipcRenderer` brut.
- `src/renderer/` : interface (HTML/SCSS/TS), aucun accès Node direct.
- `src/shared/` : liste blanche des canaux IPC partagée main/preload,
  types des messages échangés.
- Sécurité fenêtre : `contextIsolation: true`, `nodeIntegration: false`,
  `sandbox: true`, navigation externe bloquée ou ouverte dans le
  navigateur système après validation d'URL, CSP stricte dans le HTML.
- IPC : chaque canal est déclaré dans la liste blanche, les arguments
  sont validés côté main (types, tailles, chemins), jamais de chemin
  arbitraire venu du renderer.
- Serveur local éventuel : écoute sur `127.0.0.1` uniquement, port
  éphémère, jeton aléatoire par session exigé sur chaque requête,
  jamais `0.0.0.0`.
- Mises à jour et signature des binaires : décision d'interview,
  aucun canal de mise à jour non signé.
- Données utilisateur dans le dossier applicatif du système, jamais
  à côté du binaire.

## Règles communes imposées

- Racine du projet créé : `.git/`, `.ai/`, `app/` en mono-application (par défaut) ou `apps/<nom>/` en multi justifié, `docker/`, `docs/`.
  Ce starter se place dans `app/` (mono) ou `apps/<nom>/` (multi justifié) sauf décision contraire
  consignée à l'interview de cadrage.
- Versions : choisies pendant l'interview, jamais figées ici. Remplacer
  chaque `<version>` par la version retenue, puis verrouiller (lockfile).
- Layouts (header, top bar, sidebar, footer, breadcrumb, drawer, loader)
  séparés des composants partagés (modal, toast, alerte, accordéon,
  carousel) quand l'application a une interface.
- SCSS par défaut ; CSS simple seulement si l'interview le retient pour un
  petit site statique.
- GitFlow maison : une branche par feature, merge dans `dev`, `main` =
  publication. Conventional Commits et Conventional Comments, SemVer et
  changelog, décisions en MADR, niveau ASVS/NIST selon le projet.
- Suivi des tâches sur GitHub, visible dans l'éditeur. Documentation légère :
  aide-mémoire des commandes dans `docs/`, pas de prose superflue.
- Génération non destructive : ne jamais écraser un fichier existant sans
  feu vert humain. Brief complet : push de `dev` et création des
  issues sans feu vert séparé ; publication `stage`/`main` et
  déploiement de production sur feu vert humain explicite.
- Aucun secret dans le dépôt : `.env.dist` avec clés vides seulement,
  valeurs réelles hors dépôt.
- Docker obligatoire dès la génération (`docker/` jamais absent ni
  vide ; exception seulement si le brief tranche explicitement contre
  Docker, décision tracée) : un fichier compose complet par
  environnement (dev, test, prod), pas de compose de base bricolé par
  surcharges successives.
- CI GitHub Actions dès la génération : workflow `.github/workflows/`
  (lint, tests, build) créé avec le projet ; exception seulement si le
  brief tranche explicitement contre la CI (décision tracée).

## Commandes (à adapter après choix des versions)

```bash
npm install
npm run dev        # développement
npm run build      # compilation TypeScript
npm run package    # empaquetage (outil choisi à l'interview)
```

## Décisions à trancher à l'interview

- Versions Electron / Node / TypeScript : `<version>` à remplacer.
- Framework du renderer éventuel, ou HTML/SCSS/TS seuls.
- Serveur local nécessaire ou IPC seul.
- Plateformes cibles, signature, canal de mise à jour.

## Vérification avant premier commit

- [ ] Tous les `<version>` remplacés, lockfile généré et commité.
- [ ] `.env` réel hors dépôt, `.env.dist` clés vides seulement.
- [ ] Branche `dev` créée, `main` réservée à la publication.
- [ ] Aide-mémoire commandes créé dans `docs/`.
- [ ] Application démarre en local et page/endpoint de démonstration répond.
- [ ] Aucun secret, aucun identifiant réel dans les fichiers générés.
