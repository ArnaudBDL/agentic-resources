# Templates

Le répertoire `templates/` contient les modèles réutilisables
servant de point de départ : structures de projets, gabarits de code,
de documentation et de ressources agentiques, dont la projection aux
formats natifs des assistants. Un template décrit une structure de
départ à adapter ; l'implémentation de référence qui montre un
résultat fini relève d'`examples/`.

## État actuel

61 ressources au catalogue [registry/templates.yaml](../registry/templates.yaml),
toutes en statut `draft` / maturité `experimental`, et la famille est
annoncée dans [registry/index.yaml](../registry/index.yaml). La liste
des ressources fait foi au catalogue, pas ici : une ressource absente
du catalogue n'est pas sélectionnable, et un emplacement encore vide
n'est pas une ressource existante.

## Organisation

- `projects/` — structures de départ par type d'application et par
  stack : rempli (34) ; quelques emplacements du plan restent vides
  (dont les bibliothèques Angular/Symfony), à remplir au fil des
  besoins par transposition.
- `documentation/` — gabarits de documentation : rempli (13).
- `code/` — gabarits de code et de configuration de dépôt : rempli (7).
- `agents/`, `skills/`, `workflows/`, `conventions/` — gabarits de
  ressources agentiques : rempli (1 chacun).
- `copilot/` — projection aux formats natifs Copilot, déclencheur
  d'initialisation décrit dans [BOOTSTRAP.md](../BOOTSTRAP.md) :
  rempli (1).
- `github/`, `frontend/` : remplis (1 chacun).

Un emplacement vide est un plan à remplir, pas un modèle disponible :
un agent s'appuie alors sur les conventions et skills correspondants
et signale l'absence de template.

## Contenu attendu d'un template

Un template est une description d'architecture du point de départ,
pas un squelette copiable prêt à lancer. Chaque template contient :

1. **Objectif** : le type de projet ou d'élément concerné et le point
   de départ fourni.
2. **Technologies** : les technologies supposées, en distinguant
   celles qui sont requises de celles qui sont optionnelles.
3. **Structure suggérée** : l'arborescence de départ, avec les
   éléments optionnels et la condition qui justifie leur présence.
4. **Responsabilités des composants** : le rôle de chaque répertoire
   ou composant principal, et ce qui ne doit pas s'y trouver.
5. **Adaptation et validation** : comment adapter le modèle au projet
   réel, ce qu'il faut retirer ou ajouter selon le besoin, et comment
   vérifier le résultat obtenu.
6. **Ressources associées** : les conventions, skills et policies
   applicables, cités par leur chemin dans ce référentiel.
7. **Limites** : ce que le template ne fournit pas et les décisions
   qui restent à prendre pour le projet cible.

Un template doit rester générique : aucun nom, aucune donnée et
aucun secret propre à un projet réel. Les éléments optionnels ne
doivent pas être créés par défaut lorsqu'aucun besoin du projet ne
les justifie.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/templates.yaml](../registry/templates.yaml).

## Principe fondamental

Un template fournit un point de départ cohérent et adapté au type
d'application et à la stack visés, sans imposer les choix propres à
un projet particulier ni se substituer aux conventions et skills qui
gouvernent la suite du développement.
