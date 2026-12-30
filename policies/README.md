# Policies

## Présentation

Le répertoire `policies/` contient les règles obligatoires
qui encadrent le comportement des agents IA
et l'utilisation des ressources agentiques.

Les policies définissent les limites, obligations,
permissions et exigences de sécurité applicables.

Contrairement aux conventions, elles définissent
principalement ce qui doit être respecté ou interdit.

## Organisation

```text
policies/
├── README.md
├── human-in-the-loop.md
├── resource-validation.md
├── git/
├── permissions/
├── quality/
└── security/
    └── secrets-hygiene.md
```

### Domaines

| Répertoire | Responsabilité |
|---|---|
| `git/` | Règles relatives aux opérations Git |
| `permissions/` | Autorisations et limites d'intervention |
| `quality/` | Exigences minimales de qualité |
| `security/` | Protection des systèmes et des données |

## Ressources disponibles

Trois policies sont rédigées et applicables :

| Policy | Objet |
|---|---|
| `human-in-the-loop.md` | Décisions qu'un agent peut prendre de manière autonome et situations nécessitant une confirmation ou un arbitrage humain |
| `resource-validation.md` | Détection et signalement des anomalies des ressources : manquantes, contradictoires, erronées, insuffisantes, incompatibles ou obsolètes |
| `security/secrets-hygiene.md` | Empêcher qu'un secret réel entre dans un dépôt Git, une documentation, un message ou une sortie d'outil, et conduite à tenir en cas d'exposition |

Les catégories `git/`, `permissions/` et `quality/` sont vides :
c'est un plan à remplir au fil des besoins, pas un périmètre
abandonné. Elles accueilleront les règles obligatoires de leur
domaine lorsqu'elles seront formalisées.

## Définition d'une policy

Chaque policy doit préciser :

1. Son objectif.
2. Son périmètre d'application.
3. Les obligations.
4. Les interdictions.
5. Les conditions nécessitant une autorisation.
6. Les contrôles attendus.
7. Le comportement en cas de violation.

Les règles doivent être explicites et vérifiables.

## Application

Les agents doivent :

- Identifier les policies applicables.
- Les respecter pendant leurs opérations.
- Vérifier les permissions disponibles.
- Signaler les violations potentielles.
- Suspendre les opérations présentant un risque non autorisé.

Une policy locale ne peut pas contourner
les restrictions de sécurité de l'environnement d'exécution.

## Validation des ressources

La policy `resource-validation.md` définit les contrôles
permettant d'identifier :

- Les ressources manquantes.
- Les contradictions.
- Les erreurs.
- Les informations insuffisantes.
- Les incompatibilités.
- Les ressources obsolètes.

Les agents doivent signaler les anomalies significatives
et proposer des corrections lorsque cela est possible.

## Relations avec les autres ressources

- `agents/` : applique les policies.
- `skills/` : respecte les restrictions applicables.
- `workflows/` : intègre les contrôles obligatoires.
- `tools/` : applique les permissions techniques.
- `conventions/` : définit les pratiques de développement.
- `evaluations/` : vérifie le respect des obligations.
- `registry/policies.yaml` : référence les policies disponibles pour la découverte.

## Évolution

Toute modification d'une policy doit :

- Être documentée.
- Identifier les ressources concernées.
- Vérifier les conséquences sur les workflows existants.
- Préserver les exigences de sécurité.
- Être validée lorsque nécessaire.

## Principe fondamental

Les policies définissent les limites obligatoires
dans lesquelles les agents peuvent agir.

L'autonomie des agents ne doit jamais être interprétée
comme une autorisation de contourner ces règles.
