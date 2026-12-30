# Gabarit de détail de tâche — `tasks/T-XXX.md`

> **Mode d'emploi du gabarit** (à supprimer dans le fichier produit) :
> créer un fichier par tâche qui justifie un détail, dans le dossier
> `tasks/` voisin du `TASKS.md`, nommé exactement `T-XXX.md` avec
> l'`id` de la tâche, et référencé par la propriété `detail` du
> board. Règles complètes : skill `kanban-tasks`.

Structure imposée, sans propriété supplémentaire :

1. Titre `# T-XXX`, identique à l'`id` de la tâche du board.
2. `- steps:` suivi d'une checklist Markdown indentée : la seule
   propriété supportée du fichier de détail.
3. Un bloc ```` ```md ```` de description libre : contexte,
   contraintes, critères d'acceptation observables, références.

## Fichier à copier

````md
# T-001

- steps:
  - [ ] Identifier les champs à valider
  - [ ] Ajouter les règles de validation côté client
  - [ ] Ajouter les messages d'erreur utilisateur
  - [ ] Tester les cas valides et invalides
  - [ ] Mettre à jour la documentation concernée

```md
Ajouter la validation du formulaire de contact pour empêcher les
soumissions incomplètes ou invalides.

Contexte :
Le formulaire accepte aujourd'hui des envois vides, qui arrivent
ensuite en base sans moyen de recontacter l'expéditeur.

Périmètre :
- Contrôles côté client et messages visibles par l'utilisateur.
- Aucune modification du format des données envoyées au serveur.

Critères d'acceptation :

- Un champ obligatoire vide bloque l'envoi et affiche un message
  associé au champ.
- Une adresse e-mail mal formée est signalée avant envoi.
- Un formulaire valide s'envoie comme avant, sans message d'erreur.

Références :
- Spec : SPEC-003, exigences REQ-002 et REQ-003.
- Décision : aucune.
```
````

## Règles de rédaction

- **Steps vérifiables** : chaque case correspond à un résultat
  constatable, pas à une intention (« Tester les cas invalides »,
  pas « Bien tester »). Cocher au fur et à mesure de l'exécution,
  jamais en bloc à la fin pour faire propre.
- **Description factuelle** : contexte confirmé uniquement. Une
  hypothèse est écrite comme hypothèse ; un arbitrage ouvert est
  nommé comme tel et renvoie à son document, il n'est pas tranché
  dans le détail de tâche.
- **Critères d'acceptation observables** : formulés en résultat
  visible ou mesurable, alignés sur la spec quand elle existe
  (référencer les `REQ-XXX`). C'est sur eux que la revue décide du
  passage en `DONE`.
- **Blocages** : si la tâche passe en `PAUSED`, ajouter dans le bloc
  de description une section « Blocage » datée : raison, ce qui est
  attendu, de qui. À la reprise, la section est close, pas effacée
  sans trace si elle explique un retard.
- **Findings de revue** : les corrections demandées en `REVIEW` sont
  consignées ici (ou référencées) pour que le retour en `DOING` soit
  traçable.
- **Aucun secret** : ni identifiant, ni jeton, ni donnée personnelle
  dans un détail de tâche ; référencer le coffre ou le document
  approprié sans en recopier le contenu.

## Quand ne pas créer de détail

Une tâche d'une ligne, sans ambiguïté ni critère particulier
(« Renommer le libellé du bouton d'envoi »), peut vivre sur le board
seul. Dès qu'il y a plusieurs étapes, un risque, une dépendance ou
un critère non trivial, le détail devient obligatoire en pratique :
c'est lui qui rend la tâche revuable par quelqu'un d'autre.
