# Examples

Le répertoire `examples/` contiendra les implémentations de
référence qui illustrent, sur une stack donnée, l'application des
conventions, skills et templates de ce référentiel : à quoi ressemble
le résultat concret lorsque les règles associées sont correctement
appliquées. Un exemple montre un résultat ; le point de départ à
adapter vit dans `templates/`.

## État actuel

Aucune ressource pour l'instant : c'est un plan à remplir, pas un
contenu disponible. Le catalogue
[registry/examples.yaml](../registry/examples.yaml) existe mais déclare
`resources: []` et n'est pas annoncé dans
[registry/index.yaml](../registry/index.yaml), conformément à la
règle : n'annoncer une famille que si elle contient au moins une
ressource. Un agent ne doit pas présenter un répertoire vide de
cette famille comme une ressource existante.

## Organisation

Plan à remplir : un répertoire par stack, 36 stacks prévues —
`angular/`, `apache/`, `capacitor/`, `django/`, `docker/`,
`electron/`, `expressjs/`, `fastapi/`, `flutter/`, `github-actions/`,
`gitlab-ci/`, `go/`, `ionic/`, `java/`, `javascript/`, `jenkins/`,
`laravel/`, `mongodb/`, `nestjs/`, `nextjs/`, `nginx/`, `nodejs/`,
`php/`, `postgresql/`, `python/`, `react/`, `spring-boot/`,
`sqlite/`, `svelte/`, `sveltekit/`, `symfony/`, `tauri/`,
`typescript/`, `vite/`, `webpack/`, `wordpress/`.

Les exemples viennent après les conventions, skills et templates
qu'ils illustrent, et seront rédigés au fil des besoins, lorsqu'une
stack sera mise en œuvre ou transposée depuis une stack déjà
couverte. En attendant, un agent s'appuie sur la convention, le
skill ou le template correspondant et signale l'absence d'exemple.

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
