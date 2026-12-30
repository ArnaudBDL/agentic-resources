# [Nom affiché du service]

> Gabarit de README d'un service (distant ou local) d'un projet
> initialisé. À installer à la racine du service, placeholders
> remplacés. Un service par domaine métier ; ce fichier décrit le
> service, pas le projet entier.

## Identité du service

- **Nom** : [slug du service, ex. `<slug-projet>-server-<domaine>-service`]
- **Domaine** : [domaine métier couvert, et ce qu'il ne couvre pas]
- **Responsable** : [rôle ou équipe]

## Stack sélectionnée

- **Langage / runtime** : [selon `00-META/context/stack.yml`]
- **Framework** : [selon le profil ; ne pas appliquer un skill de
  technologie non sélectionnée]
- **Données** : [base, recherche, files — selon le profil]

## Rôle

[Ce que le service fait, ses entrées et sorties, ses dépendances
vers les autres services, et ses frontières : ce qui appartient à
un autre service ne se duplique pas ici.]

## Développement

```text
[commande d'installation des dépendances]
[commande de lancement en développement]
```

## Build

```text
[commande de build]
```

## Test

```text
[commande de test]
```

## Déploiement

[Comment le service part en production : pipeline, environnements,
variables de configuration attendues — noms seulement, jamais de
valeurs secrètes dans ce fichier.]

## Règles

- Le cœur métier reste indépendant du transport et du framework
  quand l'architecture du projet le prévoit.
- Aucun secret versionné ; configuration par environnement.
- Les contrats exposés (API, événements) sont spécifiés avant
  implémentation et versionnés quand ils changent.

## Fichiers META liés

- Contexte et profil : `00-META/context/`
- Gouvernance : `00-META/governance/`
- Décisions : `00-META/decisions/`
- Specs du domaine : `03-PRODUCT/`
