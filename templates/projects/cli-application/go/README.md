# Template — Application CLI Go

> Statut : draft / experimental — starter non testé. À valider sur un
> projet réel avant de le considérer comme fiable. Aucune version n'est
> figée : tous les `<version>` se remplacent à l'interview de cadrage.

Starter d'outil en ligne de commande en Go, bibliothèque standard
d'abord : sous-commandes explicites, codes de sortie documentés, sortie
humaine par défaut et `--json` pour les scripts. Binaire unique, aucune
dépendance imposée.

## Arborescence du squelette

```text
go.mod
cmd/app/main.go
internal/cli/{cli.go,version.go}
internal/cli/cli_test.go
```

## Architecture imposée

- `cmd/app/main.go` : point d'entrée mince, transmet les arguments et
  traduit le résultat en code de sortie. Aucune logique métier.
- `internal/cli/` : analyse des arguments, sous-commandes, aide.
  Chaque sous-commande = un fichier, une responsabilité.
- Logique métier sous `internal/<domaine>/`, testable sans terminal :
  entrées/sorties injectées (`io.Writer`), jamais `fmt.Println` direct
  dans le métier.
- Codes de sortie : 0 succès, 1 erreur d'exécution, 2 erreur d'usage.
  Documentés dans l'aide et le README du projet créé.
- Erreurs sur stderr, résultats sur stdout ; `--json` produit du JSON
  stable sur stdout pour l'automatisation.
- Configuration : flags > variables d'environnement > fichier de config
  > valeurs par défaut, ordre documenté.
- Aucune action destructive sans confirmation explicite ou flag `--yes`
  documenté ; mode `--dry-run` quand l'outil modifie quelque chose.
- Version affichée par `--version`, injectée au build (SemVer, changelog).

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
  feu vert humain. Aucune publication, aucun déploiement, aucun push sans
  feu vert humain explicite.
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
go run ./cmd/app --help
go test ./...
go vet ./...
go build -o bin/app ./cmd/app
```

## Décisions à trancher à l'interview

- Version Go : `<version>` à remplacer dans `go.mod`.
- Bibliothèque CLI externe ou bibliothèque standard seule.
- Plateformes cibles et mode de distribution du binaire.
- Fichier de configuration : format et emplacement si nécessaire.

## Vérification avant premier commit

- [ ] Tous les `<version>` remplacés, lockfile généré et commité.
- [ ] `.env` réel hors dépôt, `.env.dist` clés vides seulement.
- [ ] Branche `dev` créée, `main` réservée à la publication.
- [ ] Aide-mémoire commandes créé dans `docs/`.
- [ ] Application démarre en local et page/endpoint de démonstration répond.
- [ ] Aucun secret, aucun identifiant réel dans les fichiers générés.
