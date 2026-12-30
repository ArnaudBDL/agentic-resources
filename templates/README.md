# Templates

## Présentation

Le répertoire `templates/` contient les modèles réutilisables
servant de point de départ : structures de projets, gabarits de
code, de documentation et de ressources agentiques.

Un template décrit une structure de départ et les responsabilités
de ses composants, afin qu'un agent puisse initialiser un projet ou
un élément nouveau de façon cohérente avec les conventions et
skills associés, sans repartir d'une page blanche ni copier la
structure d'un projet existant.

## État actuel

Un template est décrit :

| Template | Objet |
|---|---|
| `projects/web-application/symfony/README.md` | Structure de départ d'une application web Symfony dont le code applicatif et l'infrastructure Docker vivent dans le même dépôt |

Tous les autres emplacements ci-dessous sont vides : c'est un plan
à remplir, pas un périmètre abandonné. Le plan couvre les types
d'applications et les stacks plausibles afin de pouvoir mettre en
place rapidement n'importe quel type de projet ; chaque
emplacement sera rempli lorsqu'un premier projet de ce type ou de
cette stack sera demandé, notamment par transposition d'un
template existant adapté au contexte de la technologie concernée.

En attendant, un agent ne doit pas présenter un emplacement vide
comme un modèle disponible : il s'appuie sur les conventions et
skills correspondants et signale l'absence de template.

## Organisation

```text
templates/
├── README.md
├── agents/
├── code/
│   ├── backend/
│   ├── database/
│   └── frontend/
├── documentation/
│   ├── architecture/
│   ├── requirements/
│   ├── specifications/
│   └── technical/
├── projects/
│   ├── background-worker/
│   ├── browser-extension/
│   ├── cli-application/
│   ├── desktop-application/
│   ├── library/
│   ├── mobile-application/
│   ├── rest-api/
│   └── web-application/
├── skills/
└── workflows/
```

### Domaines

| Répertoire | Responsabilité |
|---|---|
| `agents/` | Gabarits de définition d'agents |
| `code/` | Gabarits de code, par couche : `backend/`, `database/`, `frontend/` |
| `documentation/` | Gabarits de documents : `architecture/`, `requirements/`, `specifications/`, `technical/` |
| `projects/` | Structures de départ de projets, par type d'application puis par stack |
| `skills/` | Gabarits de définition de skills |
| `workflows/` | Gabarits de définition de workflows |

### Plan des templates de projet

| Type d'application | Stacks annoncées |
|---|---|
| `projects/background-worker/` | `go/`, `nodejs/` |
| `projects/browser-extension/` | `typescript/` |
| `projects/cli-application/` | `go/`, `nodejs/`, `php/`, `python-typer/` |
| `projects/desktop-application/` | `electron/`, `tauri/` |
| `projects/library/` | `angular/`, `go/`, `nodejs/`, `symfony/` |
| `projects/mobile-application/` | `angular/` |
| `projects/rest-api/` | `django-rest/`, `expressjs/`, `fastapi/`, `flask/`, `go/`, `laravel/`, `nestjs/`, `symfony/` |
| `projects/web-application/` | `angular/`, `django/`, `express-ejs/`, `flask/`, `laravel/`, `nextjs/`, `nuxt/`, `react-vite/`, `sveltekit/`, `symfony/` (décrit), `wordpress/` |

Les gabarits `agents/`, `code/`, `documentation/`, `skills/` et
`workflows/` font également partie du plan à remplir.

## Contenu attendu d'un template

Le template Symfony existant donne le niveau de description visé :
une description d'architecture du point de départ, pas un squelette
copiable prêt à lancer. Chaque template devra contenir :

1. **Objectif** : le type de projet ou d'élément concerné et le
   point de départ fourni.
2. **Technologies** : les technologies supposées, en distinguant
   celles qui sont requises de celles qui sont optionnelles.
3. **Structure suggérée** : l'arborescence de départ, avec les
   éléments optionnels et la condition qui justifie leur présence.
4. **Responsabilités des composants** : le rôle de chaque
   répertoire ou composant principal, et ce qui ne doit pas s'y
   trouver.
5. **Adaptation et validation** : comment adapter le modèle au
   projet réel, ce qu'il faut retirer ou ajouter selon le besoin,
   et comment vérifier le résultat obtenu.
6. **Ressources associées** : les conventions, skills et policies
   applicables, cités par leur chemin dans ce référentiel.
7. **Limites** : ce que le template ne fournit pas et les décisions
   qui restent à prendre pour le projet cible.

Un template doit rester générique : aucun nom, aucune donnée et
aucun secret propre à un projet réel. Les éléments optionnels ne
doivent pas être créés par défaut lorsqu'aucun besoin du projet ne
les justifie.

Lorsqu'une stack nouvelle est demandée, un template existant peut
servir de base de transposition : la structure et les
responsabilités sont reprises et adaptées aux idiomes, outils et
conventions de la technologie concernée, sans copier ce qui est
propre à la stack d'origine.

## Relations avec les autres ressources

- `conventions/` : définit les règles auxquelles la structure du
  template doit être conforme.
- `skills/` : décrit les procédures d'initialisation et de
  développement qui s'appuient sur le template.
- `examples/` : montre le résultat obtenu en instanciant et en
  complétant un template sur une stack donnée.
- `agents/` et `workflows/` : utilisent les templates lors de
  l'initialisation des projets.
- `policies/` : définit les obligations à respecter dès la
  structure de départ, notamment pour les secrets.
- `registry/templates.yaml` : référence les templates disponibles
  pour la découverte.

## Principe fondamental

Un template fournit un point de départ cohérent et adapté au type
d'application et à la stack visés, sans imposer les choix propres à
un projet particulier ni se substituer aux conventions et skills
qui gouvernent la suite du développement.
