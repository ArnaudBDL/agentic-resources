# Memory

## Présentation

Le répertoire `memory/` contient les stratégies,
configurations et mécanismes permettant aux agents IA
de conserver et de réutiliser des informations.

La mémoire contribue à maintenir la continuité du travail,
à préserver les décisions et à limiter la répétition
des informations déjà connues.

Ce répertoire contient les mécanismes réutilisables,
pas les données personnelles ou métier des projets.

## Organisation

```text
memory/
├── README.md
├── contextual/
├── long-term/
├── persistence/
└── short-term/
```

### Domaines

| Répertoire | Responsabilité |
|---|---|
| `contextual/` | Construction et sélection du contexte pertinent |
| `long-term/` | Conservation durable des connaissances |
| `persistence/` | Stockage, récupération et synchronisation |
| `short-term/` | Gestion des informations temporaires |

## Mémoire à court terme

Concerne notamment :

- Le contexte d'une tâche.
- Les opérations en cours.
- Les résultats intermédiaires.
- Les décisions temporaires.

Ces informations peuvent être supprimées
lorsqu'elles ne sont plus nécessaires.

## Mémoire à long terme

Concerne notamment :

- Les décisions validées.
- Les préférences persistantes.
- Les connaissances réutilisables.
- Les informations nécessaires à la continuité des projets.

Les informations doivent être actualisables
et leur origine identifiable.

## Gestion du contexte

Les mécanismes contextuels doivent permettre :

- D'identifier les informations pertinentes.
- De limiter les données inutiles.
- De préserver les décisions importantes.
- De détecter les informations contradictoires.
- De distinguer les faits des hypothèses.

## Persistance

Les mécanismes de persistance doivent définir :

- Les formats de stockage.
- Les règles de conservation.
- Les méthodes de récupération.
- Les mécanismes de mise à jour.
- Les conditions de suppression.

## Sécurité

Les mécanismes de mémoire doivent :

- Respecter les permissions.
- Limiter la conservation des données sensibles.
- Éviter les fuites entre projets.
- Permettre la correction des informations erronées.
- Respecter les politiques de confidentialité applicables.

## Relations avec les autres ressources

- `agents/` : consomme et actualise les informations.
- `orchestration/` : organise le partage de contexte.
- `workflows/` : définit les moments de conservation.
- `policies/` : encadre la confidentialité et la rétention.
- `schemas/` : définit les formats de mémoire.

## Principe fondamental

La mémoire doit permettre aux agents de travailler
avec un contexte pertinent, fiable et actualisé.

Elle ne doit pas devenir une source incontrôlée
d'informations obsolètes ou contradictoires.
