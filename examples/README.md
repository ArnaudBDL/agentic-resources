# Examples

Le répertoire `examples/` contient les implémentations de
référence qui illustrent, sur une stack donnée, l'application des
conventions, skills et templates de ce référentiel : à quoi ressemble
le résultat concret lorsque les règles associées sont correctement
appliquées. Un exemple montre un résultat ; le point de départ à
adapter vit dans `templates/`.

## État actuel

6 ressources au catalogue [registry/examples.yaml](../registry/examples.yaml),
toutes en statut `draft` / maturité `experimental`, et la famille est
annoncée dans [registry/index.yaml](../registry/index.yaml). La liste
des ressources fait foi au catalogue, pas ici : une ressource absente
du catalogue n'est pas sélectionnable, et un emplacement encore vide
n'est pas une ressource existante.

## Organisation

- Remplis (1 chacun) : `angular/`, `symfony/`, `expressjs/`,
  `wordpress/`, `docker/`, `github-actions/`.
- Les autres emplacements par stack prévus au plan restent vides :
  ils se remplissent au fil des besoins, par transposition depuis
  une stack déjà couverte. En attendant, un agent s'appuie sur la
  convention, le skill ou le template correspondant et signale
  l'absence d'exemple.

## Format d'une ressource

Chaque exemple devra contenir :

1. **Objectif** : ce que l'exemple démontre, en une ou deux phrases.
2. **Stack** : les technologies utilisées et, lorsque c'est
   pertinent, leurs versions de référence.
3. **Ressources illustrées** : les conventions, skills et templates
   appliqués, cités par leur chemin dans ce référentiel.
4. **Structure** : l'arborescence des fichiers de l'exemple et le
   rôle de chacun.
5. **Code et configuration** : les fichiers nécessaires à la
   démonstration, limités au périmètre illustré.
6. **Vérification** : comment lancer, tester ou contrôler l'exemple,
   et le résultat attendu.
7. **Limites** : ce que l'exemple ne démontre pas, les
   simplifications assumées et ce qui resterait à faire pour un
   usage réel.

Un exemple doit rester générique : aucun nom, aucune donnée et aucun
secret propre à un projet réel. Les valeurs d'exemple sont fictives
et signalées comme telles lorsque l'ambiguïté est possible.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/examples.yaml](../registry/examples.yaml).

## Principe fondamental

Un exemple rend une règle ou une procédure tangible : il montre le
résultat attendu, dans une stack précise, sans se substituer à la
convention, au skill ou au template qu'il illustre. En cas de
divergence, c'est la ressource citée qui fait foi, et l'écart doit
être signalé.
