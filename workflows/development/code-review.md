# Workflow Code Review

## Objectif

Relire une pull request — le code, pas seulement la
gouvernance — avant fusion dans `dev` (ou `main` pour un
hotfix). La revue constate des écarts, les classe avec
Conventional Comments, et se conclut par une approbation ou
des demandes de changement explicites.

La cohérence documentaire du projet (specs, arbitrages,
faits) relève d'un autre workflow :
`workflows/development/project-coherence-review.md`.
Ne pas mélanger les deux vocabulaires.

## Déclencheurs

- PR ouverte vers `dev` ou `main`, CI verte ou en cours.
- Demande de relecture d'un diff précis.

## Entrées

- La PR, son issue liée et les critères d'acceptation.
- La spec ou décision de référence, si elle existe.
- `CODEOWNERS` : propriétaires des zones touchées.
- Résultats CI : tests, lint, typecheck, scans.

## Principes

- Relire le diff, pas le résumé : ouvrir les fichiers
  touchés et leur contexte quand le diff ne suffit pas.
- Taille cible : une PR relisible en une session. Au-delà
  (plusieurs centaines de lignes de logique), demander le
  découpage plutôt que survoler.
- La revue juge le changement contre son intention déclarée
  (issue, critères), pas contre un goût personnel ; les
  préférences de style relèvent du formateur et du linter.
- Un relecteur qui ne comprend pas signale un problème de
  lisibilité ou de documentation, pas son incompétence.

## Conventional Comments

Chaque commentaire suit le format Conventional Comments :

```text
<label> [décorations]: <sujet>

[discussion]
```

Labels : `praise`, `nitpick`, `suggestion`, `issue`, `todo`,
`question`, `thought`, `chore`, `note`, `typo`, `polish`,
`quibble`.

Décorations : `blocking` (doit être résolu avant fusion),
`non-blocking` (ne doit pas retarder la fusion),
`if-minor` (à faire seulement si le changement reste mineur).

Exemples :

```text
issue (blocking): ce cas écrase la commande existante

Si l'identifiant est déjà présent, l'insertion remplace la
ligne au lieu d'échouer. Ajouter un test sur ce cas.
```

```text
suggestion (non-blocking): extraire ce calcul dans un helper
question: que se passe-t-il si la liste est vide ici ?
nitpick (if-minor): nommer `totalTtc` plutôt que `t2`
praise: le test de régression couvre exactement le bug signalé
```

Règles :

- Tout `blocking` dit ce qui doit changer et pourquoi ;
  « à revoir » n'est pas un commentaire actionnable.
- Pas d'échelle de sévérité maison dans les PR : le couple
  label + décoration suffit. L'échelle
  critique/haute/moyenne/basse est réservée aux audits et à
  la revue de cohérence.
- Les conversations sont résolues par la personne qui les a
  ouvertes, après correction ou accord explicite.

## Checklist de revue du code

À parcourir selon ce que le diff touche ; tout point non
vérifié est dit comme tel plutôt que passé sous silence.

### Correction et cas limites

- Le comportement correspond aux critères d'acceptation.
- Cas limites : vide, zéro, négatif, très grand, doublons,
  unicode, fuseaux horaires, dates invalides.
- Concurrence : accès simultanés, idempotence, conditions de
  course, transactions.
- Erreurs : échecs gérés explicitement, messages utiles,
  pas d'erreur avalée en silence, pas de fuite d'information
  interne vers l'utilisateur.

### Compatibilité et données

- Compatibilité ascendante de l'API et des formats ; rupture
  = `BREAKING-CHANGE:` et entrée changelog.
- Migrations : expand-contract (ajouter, migrer, retirer en
  versions séparées), réversibilité ou procédure écrite,
  volume de données réel pris en compte.

### Tests

- Tests nouveaux ou mis à jour pour le comportement changé ;
  bug = test de régression qui échouait avant.
- Tests déterministes, sans dépendance à l'heure, au réseau
  ou à l'ordre d'exécution.
- Couverture des cas limites ci-dessus, pas seulement du
  chemin nominal.

### Sécurité

- Entrées validées, sorties échappées, autorisations
  vérifiées côté serveur, pas seulement dans l'interface.
- Aucun secret, aucune donnée personnelle dans le code, les
  tests ou les logs.
- Niveau ASVS/NIST du projet respecté sur les zones touchées.

### Observabilité

- Logs utiles et sobres aux points de décision et d'erreur,
  sans données sensibles.
- Métriques/alertes si le changement crée un mode de panne
  nouveau.

### Expérience utilisateur

- Accessibilité : navigation clavier, libellés, contrastes,
  alternatives textuelles quand l'interface change.
- i18n : textes externalisés, formats de dates/nombres selon
  la locale, pas de concaténation de phrases traduites.
- Performance : requêtes N+1, pagination, taille des réponses,
  travail répété dans une boucle chaude.

### Hygiène### Complétude et SEO/GEO (si le diff touche pages publiques ou configuration)

- Title/description uniques, image de partage, JSON-LD valide et
  fidèle, sitemap et robots à jour, consentement avant pixel :
  convention SEO/GEO. En cas de doute, lancer l'agent
  checklist-verifier plutôt que survoler.

### Hygiène

- Commits Conventional Commits, PR titrée de même, issue
  liée (`Closes #123`), ligne de changelog si visible.
- Pas de code mort, pas de TODO sans issue, pas de fichier
  généré commité par accident.
- Documentation touchée mise à jour dans la même PR.

## CODEOWNERS et approbations

- Les zones listées dans `CODEOWNERS` exigent la revue de
  leur propriétaire ; les rulesets l'appliquent (voir
  `git-workflow.md` §7).
- Approbation = « je fusionnerais ceci » ; pas d'approbation
  de politesse sur un diff non lu.
- Demande de changement = au moins un commentaire
  `blocking` non résolu, énoncé clairement.

## Auto-revue

Avant de demander une revue, l'auteur relit son propre diff
dans l'interface de la PR, comme un relecteur :

- chaque fichier touché est intentionnel ;
- les commentaires de code expliquent le pourquoi, pas le quoi ;
- les points de la checklist applicables sont vérifiés ;
- la description de PR dit ce qui a été testé et comment.

En solo, l'auto-revue documentée dans la PR remplace
l'approbation d'un tiers ; elle ne supprime ni la PR ni la CI.

## Délais

- Première relecture sous un jour ouvré par défaut ; une PR
  qui attend bloque le WIP (voir `task-tracking.md` §4).
- Hotfix : relecture immédiate, checklist réduite au
  périmètre du correctif, revue complète a posteriori si
  nécessaire.

## Sorties

- Approbation, ou demandes de changement en Conventional
  Comments, conversations résolues avant fusion.
- Fusion en squash vers `dev` une fois CI verte et
  conversations closes.
