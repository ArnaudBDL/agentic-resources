# Conventions

## Présentation

Le répertoire `conventions/` contient les règles et standards
de conception et de développement adoptés dans les projets.

Ces conventions formalisent les pratiques techniques,
architecturales et organisationnelles à respecter.

Elles permettent aux agents IA de produire des résultats
homogènes, cohérents et conformes aux méthodes définies.

## Organisation

```text
conventions/
├── README.md
├── architecture/
├── databases/
├── documentation/
├── frameworks/
├── general/
├── identity/
├── languages/
└── api/
```

### Domaines

| Répertoire | Responsabilité |
|---|---|
| `api/` | Conception des API et contrats d'échange |
| `architecture/` | Organisation et conception des applications |
| `databases/` | Modélisation et conventions des bases de données |
| `documentation/` | Structure et rédaction de la documentation |
| `frameworks/` | Conventions propres aux frameworks |
| `general/` | Règles transversales de développement |
| `identity/` | Modélisation des utilisateurs et authentification |
| `languages/` | Conventions propres aux langages |

## Définition d'une convention

Chaque convention doit préciser :

1. Son objectif.
2. Son périmètre d'application.
3. Les règles obligatoires.
4. Les recommandations éventuelles.
5. Les exceptions autorisées.
6. Des exemples conformes.
7. Les critères de validation.

Les règles doivent être explicites et vérifiables.

## Application

Les agents doivent :

1. Identifier les conventions applicables.
2. Les consulter avant de produire ou modifier du code.
3. Respecter les règles obligatoires.
4. Vérifier la conformité du résultat.
5. Signaler les contradictions et ambiguïtés.

Les conventions spécifiques à un projet peuvent compléter
ou remplacer les conventions communes lorsqu'une exception
est explicitement définie.

## Relations avec les autres ressources

- `skills/` : décrit comment réaliser les opérations.
- `agents/` : applique les conventions pendant ses missions.
- `templates/` : fournit des modèles conformes aux conventions.
- `policies/` : définit les obligations et restrictions.
- `evaluations/` : vérifie la conformité des résultats.
- `registry/` : référence les conventions disponibles.

Une convention ne doit pas remplacer un skill ou un workflow.

## Évolution

Les conventions peuvent évoluer avec les pratiques
et les technologies utilisées.

Toute modification doit être documentée et ne doit pas
entraîner automatiquement la modification des projets existants.

## Principe fondamental

Les conventions définissent comment les applications
et leurs composants doivent être conçus, organisés et écrits.

Elles constituent le référentiel commun des pratiques
de développement.
