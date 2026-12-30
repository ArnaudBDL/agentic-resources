# Examples

## Présentation

Le répertoire `examples/` contient les implémentations de
référence qui illustrent, sur une stack donnée, l'application des
conventions, skills et templates de ce référentiel.

Un exemple montre un résultat concret et vérifiable : à quoi
ressemble le code, la configuration ou la structure obtenus lorsque
les règles et procédures associées sont correctement appliquées.
Il sert de point de comparaison pour un agent qui produit un
résultat similaire, et de support de validation pour les ressources
qu'il illustre.

## État actuel

Aucun exemple n'est encore rempli. Les répertoires de stacks
ci-dessous constituent un plan à remplir, pas un périmètre
abandonné : les exemples viennent après les conventions, skills et
templates qu'ils illustrent, et seront rédigés au fil des besoins,
lorsqu'une stack sera mise en œuvre ou transposée depuis une stack
déjà couverte.

En attendant, un agent ne doit pas présenter un répertoire vide
comme une implémentation de référence : il s'appuie sur la
convention, le skill ou le template correspondant et signale
l'absence d'exemple.

## Organisation

Les exemples sont classés par technologie, un répertoire par stack
ou par outil :

```text
examples/
├── README.md
├── angular/
├── apache/
├── capacitor/
├── django/
├── docker/
├── electron/
├── expressjs/
├── fastapi/
├── flutter/
├── github-actions/
├── gitlab-ci/
├── go/
├── ionic/
├── java/
├── javascript/
├── jenkins/
├── laravel/
├── mongodb/
├── nestjs/
├── nextjs/
├── nginx/
├── nodejs/
├── php/
├── postgresql/
├── python/
├── react/
├── spring-boot/
├── sqlite/
├── svelte/
├── sveltekit/
├── symfony/
├── tauri/
├── typescript/
├── vite/
├── webpack/
└── wordpress/
```

### Plan des stacks

| Groupe | Stacks annoncées |
|---|---|
| Frontend, mobile et desktop | `angular/`, `capacitor/`, `electron/`, `flutter/`, `ionic/`, `javascript/`, `nextjs/`, `react/`, `svelte/`, `sveltekit/`, `tauri/`, `typescript/`, `vite/`, `webpack/` |
| Backend | `django/`, `expressjs/`, `fastapi/`, `go/`, `java/`, `laravel/`, `nestjs/`, `nodejs/`, `php/`, `python/`, `spring-boot/`, `symfony/`, `wordpress/` |
| Données et infrastructure | `apache/`, `docker/`, `github-actions/`, `gitlab-ci/`, `jenkins/`, `mongodb/`, `nginx/`, `postgresql/`, `sqlite/` |

Chaque répertoire accueillera un ou plusieurs exemples de sa stack.
Un exemple qui combine plusieurs technologies se range dans le
répertoire de sa technologie principale et cite les autres
ressources mobilisées.

## Contenu attendu d'un exemple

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
6. **Vérification** : comment lancer, tester ou contrôler
   l'exemple, et le résultat attendu.
7. **Limites** : ce que l'exemple ne démontre pas, les
   simplifications assumées et ce qui resterait à faire pour un
   usage réel.

Un exemple doit rester générique : aucun nom, aucune donnée et
aucun secret propre à un projet réel. Les valeurs d'exemple sont
fictives et signalées comme telles lorsque l'ambiguïté est
possible.

Un exemple ne remplace pas la ressource qu'il illustre : en cas de
divergence entre l'exemple et la convention, le skill ou le
template cité, c'est la ressource citée qui fait foi, et l'écart
doit être signalé.

## Relations avec les autres ressources

- `conventions/` : définit les règles que l'exemple applique.
- `skills/` : décrit la procédure dont l'exemple montre le
  résultat.
- `templates/` : fournit la structure de départ que l'exemple peut
  instancier et compléter.
- `agents/` et `workflows/` : utilisent les exemples comme
  références de résultat attendu.
- `evaluations/` : peut s'appuyer sur les exemples pour vérifier
  la conformité des résultats produits.
- `registry/examples.yaml` : référence les exemples disponibles
  pour la découverte.

## Principe fondamental

Un exemple rend une règle ou une procédure tangible : il montre le
résultat attendu, dans une stack précise, sans se substituer à la
convention, au skill ou au template qu'il illustre.
