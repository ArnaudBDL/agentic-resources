---
name: go
description: Convention Go
status: draft
maturity: experimental
---

# Convention Go

> Statut : draft / experimental. Non testée sur un projet complet ; à valider
> lors de la première utilisation réelle, puis à ajuster.

## Objectif

Fixer l'organisation et les idiomes Go des projets créés : un binaire
unique facile à déployer, des erreurs qui racontent leur chemin, un
`context.Context` propagé partout où il doit l'être. La version de Go
(`<version>`) est choisie à l'interview de cadrage, jamais figée ici.

## Périmètre

- S'applique aux services, API et CLI écrits en Go dans un projet créé.
- Racine du projet imposée : `docs/`, `docker/`, `.database/`, `.github/`, `.ai/`, `app/` en mono ou `apps/<nom>/` en multi justifié.
  L'application Go vit dans `app/` en mono-application (par défaut) ou `apps/<nom>/` en multi-applications justifié au cadrage.
- Les choix de framework web, routeur ou ORM sont tranchés à l'interview ;
  cette convention impose la structure, pas la bibliothèque.

## Layout imposé

```text
app/
  go.mod
  cmd/
    <app>/main.go        point d'entrée unique, assemblage seulement
  internal/
    config/              lecture et validation de la configuration
    domain/              entités et règles métier, sans dépendance externe
    service/             cas d'usage, orchestration
    repository/          accès aux données (interfaces + implémentations)
    httpapi/             handlers, routes, DTO, middlewares
    platform/            clients externes, journalisation, métriques
  migrations/            si base de données
  Makefile ou équivalent commandes du quotidien (aide-mémoire)
```

- `cmd/` ne contient que du câblage : lire la config, construire les
  dépendances, démarrer, gérer l'arrêt propre. Aucune logique métier.
- `internal/` protège le code applicatif : rien n'est importable de
  l'extérieur du module. `pkg/` seulement si une bibliothèque publique est
  un objectif explicite du cadrage.
- Un binaire par application : `go build -o <app> ./cmd/<app>`. Plusieurs
  binaires seulement si l'interview les justifie (worker séparé, CLI
  d'administration), chacun dans son `cmd/<nom>/`.
- Dépendances orientées vers l'intérieur : `httpapi` → `service` →
  `domain` ; `repository` implémente des interfaces définies côté
  consommateur. Le domaine n'importe ni HTTP, ni SQL, ni framework.

## Erreurs

- Toute erreur est traitée ou remontée, jamais ignorée en silence.
  `_ =` sur une erreur exige un commentaire de justification.
- Envelopper avec le contexte et `%w` pour préserver la chaîne :
  `return fmt.Errorf("charger l'utilisateur %s: %w", id, err)`.
- Erreurs sentinelles (`var ErrNotFound = errors.New("…")`) ou types
  d'erreur métier quand l'appelant doit distinguer les cas ; test par
  `errors.Is` / `errors.As`, jamais par comparaison de chaînes.
- Le message d'erreur dit l'opération tentée, pas la solution ; aucun
  secret ni donnée personnelle dedans.
- `panic` réservé aux erreurs de programmation irrécupérables au démarrage
  (configuration invalide) ; jamais pour un cas métier ou une entrée
  utilisateur. Un middleware de récupération protège le serveur HTTP.

## Context

- `context.Context` en premier paramètre de toute fonction qui fait de
  l'E/S, appelle un service ou peut durer : `func (s *Service) Get(ctx context.Context, id string)`.
- Jamais de contexte stocké dans une struct ; il voyage par les paramètres.
- Le handler HTTP part de `r.Context()` ; les délais (`context.WithTimeout`)
  sont posés aux frontières (appel externe, requête base) avec des valeurs
  issues de la configuration.
- Annulation respectée : les boucles longues et les attentes écoutent
  `ctx.Done()`. Un `context.Background()` au milieu du code métier est un
  signal d'alerte à justifier.

## Concurrence

- Une goroutine a toujours un propriétaire, une condition d'arrêt et un
  moyen de signaler sa fin (`sync.WaitGroup`, canal de résultat, contexte).
- Canaux pour communiquer, mutex pour protéger un état partagé ; ne pas
  mélanger les deux pour le même état.
- Pas de goroutine lancée sans borne sur une entrée utilisateur (risque
  d'épuisement) : pool ou sémaphore quand le volume n'est pas maîtrisé.
- Le détecteur de course (`go test -race`) fait partie des portes qualité.

## Style et nommage

- `gofmt` (et `goimports`) obligatoires, sans exception ni débat.
- Noms courts dans les petites portées, explicites aux frontières ;
  pas de préfixe de package répété (`user.UserService` → `user.Service`).
- Interfaces petites, définies chez le consommateur, suffixe en `-er`
  quand c'est naturel. Accepter des interfaces, retourner des structs.
- Receveurs courts et cohérents (`func (s *Service)` partout).
- Commentaires de documentation sur tout élément exporté, commençant par
  le nom de l'élément.
- Constantes typées pour les énumérations métier plutôt que des chaînes
  libres.

## SOLID et DRY

`conventions/general/code-principles.md`, forme Go : petits
paquets par domaine (responsabilité unique), interfaces
définies côté consommateur et réduites à l'usage réel
(ségrégation + inversion : le domaine ne dépend pas des
détails), composition plutôt que hiérarchies, implémentations
substituables sans surprise pour l'appelant. DRY : constantes
et règles à un seul endroit, extraction à la troisième
occurrence ; un peu de duplication vaut mieux qu'une mauvaise
abstraction générique.

## Configuration et déploiement

- Configuration par variables d'environnement, lue et validée une fois au
  démarrage dans `internal/config` ; échec rapide et message clair si une
  variable requise manque. `.env.dist` avec clés vides seulement.
- Binaire statique (`CGO_ENABLED=0` sauf besoin contraire documenté),
  image Docker minimale, utilisateur non-root, healthcheck HTTP ou
  commande dédiée.
- Arrêt propre : écoute des signaux, `Shutdown` avec délai, fermeture des
  connexions. Le binaire doit survivre à un redéploiement sans perdre de
  requête en cours au-delà du délai convenu.
- Journalisation structurée (clé-valeur), niveau configurable, aucun secret.

## Tests

- Tests unitaires à côté du code (`_test.go`), tables de cas pour les
  fonctions à branches, doubles de test par interfaces plutôt que par
  moquerie systématique.
- Tests d'intégration séparés et marqués (build tag ou dossier dédié),
  lancés explicitement, jamais par surprise dans la boucle courte.
- `go vet` et le linter choisi à l'interview doivent être verts avant
  merge dans `dev`.

## Vérification

- `gofmt -l` vide, `go vet ./...`, `go test -race ./...`, build du binaire.
- Relire les `%w` : chaque erreur remontée raconte son chemin.
- Aucun `context.Background()` injustifié dans le code métier.

## Limites

- Convention draft : framework, accès données et outillage de migration
  sont choisis à l'interview.
- La structure `internal/` convient aux applications ; une bibliothèque
  publique demanderait une convention dédiée.
