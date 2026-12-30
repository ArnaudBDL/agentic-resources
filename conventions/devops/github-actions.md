# Convention GitHub Actions

## Objectif

Définir comment les workflows GitHub Actions sont organisés,
déclenchés et sécurisés, pour que chaque environnement ait
un déclencheur clair et qu'aucun déploiement ne parte par accident.

## Organisation

- Un workflow par environnement et par responsabilité, dans
  `.github/workflows/`, nommé d'après sa cible
  (`stage.yml`, `main.yml`) ou son rôle (`ci.yml`).
- Le nom affiché du workflow dit ce qu'il fait et où
  (« Deploy to Staging », « Deploy to Production »).
- Déclarer l'environnement GitHub (`environment:`) pour les
  déploiements, afin de bénéficier des protections et des secrets
  propres à chaque environnement.

## Déclencheurs

Le déclencheur fait partie du contrat de déploiement :

| Cible | Déclencheur | Sens |
|---|---|---|
| Intégration | push / pull request | vérifier, ne rien déployer |
| Préproduction | push sur la branche `stage` | déployer ce qui vient d'être mergé |
| Production | tag versionné `v*` | déployer une version identifiée |

- La production ne se déploie jamais sur un simple push de branche :
  le tag versionné est l'acte de release.
- Le flux de branches associé : `dev` → merge dans `stage` →
  test en préproduction → merge dans `main` → tag `vX.Y.Z`.
- Aucun déclencheur implicite ou trop large (`on: [push]` sans filtre)
  pour un workflow qui déploie.

## Sécurité

- Tous les secrets (SSH, tokens, mots de passe) vivent dans les
  secrets GitHub, de préférence au niveau de l'environnement.
  Jamais en clair dans le workflow, jamais affichés dans les journaux.
- Permissions minimales : déclarer `permissions:` au plus juste
  pour chaque workflow ou job.
- Épingler les actions tierces par version ; pour les actions
  sensibles (SSH, déploiement), préférer une version précise
  et connue plutôt qu'une référence flottante.
- La clé SSH de déploiement est dédiée au projet et à
  l'environnement, révocable sans toucher aux autres accès.

## Contenu des jobs

- Étapes nommées et lisibles : checkout, vérifications, déploiement,
  validation. Le journal doit raconter le déploiement.
- Scripts distants en échec rapide : `set -euo pipefail` dès la
  première ligne.
- Vérifications avant action irréversible : présence des fichiers
  attendus, validité de la configuration, version identifiée.
- Le mécanisme de déploiement suit le skill dédié
  (clone propre, bascule atomique, ancienne version conservée
  jusqu'à validation).
- Journaliser la version déployée (tag ou commit) dans la sortie.

## Échecs et reprise

- Un workflow en échec laisse l'environnement dans l'état précédent :
  pas de déploiement à moitié appliqué.
- Ne pas relancer en boucle un déploiement en échec sans avoir
  compris la cause ; corriger par un nouveau commit ou un nouveau tag.
- Toute correction passe par Git : jamais de modification directe
  sur le serveur pour « débloquer » un déploiement.

## Documentation

- Le flux complet (branches, merges, tag, déclencheurs) est documenté
  dans la documentation du projet, pas seulement dans les workflows.
- Chaque nouveau workflow est ajouté à cette documentation
  dans le même commit.
