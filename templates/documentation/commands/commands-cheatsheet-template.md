# Gabarit d'aide-mémoire commandes

> **Mode d'emploi du gabarit** (à supprimer dans le fichier produit) :
> copier le bloc ci-dessous dans `docs/commands/<stack>.md` du projet
> (ou `docs/commands.md` si une seule stack), remplacer chaque passage
> entre chevrons, ne garder que les commandes réellement utilisées
> dans le projet et supprimer ce mode d'emploi.
>
> L'aide-mémoire sert à se retrouver : pour chaque commande, **quand**
> l'utiliser vient avant la syntaxe. Une liste de commandes sans
> moment d'emploi est un catalogue, pas un aide-mémoire. Convention :
> `conventions/general/documentation.md`.

## Règles de rédaction

- **Quand d'abord.** La colonne « Quand » dit le moment du travail :
  démarrage, génération de code, changement de schéma, diagnostic,
  avant livraison… C'est elle qu'on lit quand on cherche.
- **Effet et pièges.** Ce que la commande modifie, ce qu'elle suppose
  (service démarré, environnement ciblé, dépendance installée), et le
  piège connu : destructrice, lente, silencieuse, à ne jamais lancer
  en production.
- **Commandes réelles du projet.** Dans le dépôt du projet, les
  commandes s'écrivent telles qu'on les lance, avec les vrais noms de
  services et d'environnements. Les placeholders (`<service>`) ne
  servent que dans ce gabarit et les exemples génériques.
- **Jamais de secret.** Une commande qui prend un secret en argument
  se documente par le canal d'obtention, pas avec une valeur, même
  d'exemple plausible.
- **Vérifié, pas recopié.** Chaque commande a été lancée dans le
  projet ou confrontée à l'aide de l'outil (`<outil> --help`,
  `list`…) ; une commande dont on n'est pas sûr porte « à confirmer »
  ou n'entre pas dans l'aide-mémoire.
- **Même cycle que le code** : une commande qui change, disparaît ou
  apparaît met à jour l'aide-mémoire dans la même livraison.

## Aide-mémoire à copier

```md
# Commandes <stack> — aide-mémoire

Commandes du quotidien du projet pour <stack>, et le moment où les
utiliser. Prérequis généraux : <outil installé, services démarrés,
répertoire de travail>. Dernière vérification : <YYYY-MM-DD>.

## Se repérer

| Besoin | Commande |
|---|---|
| Voir toutes les commandes disponibles | `<outil> list` |
| Aide sur une commande | `<outil> <commande> --help` |
| État / version de l'environnement | `<outil> <commande d'état>` |

## <Premier moment du travail, ex. : démarrer et développer>

| Commande | Quand | Prérequis | Effet | Pièges |
|---|---|---|---|---|
| `<commande>` | <moment> | <prérequis> | <ce qu'elle modifie ou affiche> | <piège connu, ou —> |
| `<commande>` | <moment> | <prérequis> | <effet> | <piège> |

## <Moment suivant, ex. : générer du code>

| Commande | Quand | Prérequis | Effet | Pièges |
|---|---|---|---|---|
| `<commande de génération>` | <moment> | <prérequis> | <fichiers créés> | Relire le code généré avant de committer ; ne pas régénérer par-dessus du code retouché à la main |

## <Moment suivant, ex. : données et migrations>

| Commande | Quand | Prérequis | Effet | Pièges |
|---|---|---|---|---|
| `<commande de migration>` | Après un changement de schéma | <base accessible> | <effet> | Vérifier l'environnement ciblé avant exécution ; jamais de modification de schéma directe en production |

## Diagnostiquer

| Commande | Quand | Prérequis | Effet | Pièges |
|---|---|---|---|---|
| `<commande d'inspection>` | <symptôme ou question> | — | Affiche <information> sans rien modifier | — |

## Tester et contrôler avant livraison

| Commande | Quand | Prérequis | Effet | Pièges |
|---|---|---|---|---|
| `<commande de tests>` | Avant chaque demande de fusion | <dépendances installées> | Lance la suite de tests | Un test rouge se corrige, il ne se contourne pas |
| `<commande de lint / analyse>` | Avant chaque demande de fusion | — | Signale les écarts sans modifier | Le mode correction automatique se relit en diff |

## Commandes à ne jamais lancer telles quelles

| Commande | Pourquoi | À la place |
|---|---|---|
| `<commande destructrice>` | <ce qu'elle détruit, dans quel environnement> | <procédure sûre ou renvoi runbook> |
```

## Section type : commandes d'un framework

Quand la stack est un framework à console riche, organiser
l'aide-mémoire par moment du travail plutôt que par famille de
commandes de l'outil — c'est le moment qu'on cherche, pas le nom de
la famille :

1. **Se repérer** : lister les commandes, obtenir de l'aide, vérifier
   l'environnement et les versions.
2. **Démarrer et développer** : serveur local, compilation des assets,
   vidage et réchauffement des caches.
3. **Générer** : entités, contrôleurs, formulaires, commandes — avec
   la règle de relecture du code généré.
4. **Données** : migrations (créer, appliquer, état), validation du
   schéma, données de test — avec l'environnement ciblé explicite.
5. **Diagnostiquer** : inspection de la configuration, des routes, du
   conteneur de services, des événements.
6. **Contrôler** : lint des fichiers de configuration et templates,
   analyse statique, tests.
7. **Exploiter** : travailleurs asynchrones, tâches planifiées,
   commandes de production — renvoi vers les runbooks pour les
   procédures complètes.

Exemple rempli selon cette structure :
`templates/documentation/commands/symfony-commands.md`.

## Contrôle avant livraison

- [ ] Chaque commande dit quand l'utiliser, pas seulement comment.
- [ ] Prérequis, effet et pièges remplis ; les commandes
      destructrices sont signalées dans leur ligne.
- [ ] Commandes vérifiées dans le projet (lancées ou aide de l'outil),
      aucune recopiée d'un autre projet sans contrôle.
- [ ] Aucun secret, aucun compte réel, aucune donnée client.
- [ ] Date de dernière vérification présente.
