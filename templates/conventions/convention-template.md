# Gabarit de convention

> **Mode d'emploi du gabarit** (à supprimer dans le fichier produit) :
> copier le bloc ci-dessous dans `conventions/<domaine>/<nom>.md`
> (ou `conventions/<domaine>/<sous-domaine>/<nom>.md`), remplacer
> chaque passage entre chevrons et supprimer ce mode d'emploi.
>
> Une convention énonce des règles permanentes applicables à tous les
> projets concernés ; une procédure est un skill, un enchaînement de
> phases est un workflow, une règle de gouvernance non négociable
> relève d'une policy.

## Règles d'identité

- **Frontmatter minimal obligatoire** : `name` et `description`,
  pour l'indexation par les outils. `name` est le nom de base du
  fichier en kebab-case, sans suffixe ; l'identifiant registry ajoute
  `-convention` (fichier `decision-recording.md`, frontmatter
  `decision-recording`, registry `decision-recording-convention`).
- `description` : une ou deux phrases, quoi + périmètre, mots-clés
  FR et EN ; elle sert à la sélection, elle ne promet pas des règles
  que la convention ne contient pas.
- Le titre `#` est le nom lisible de la convention, en français.
- Le nom de fichier est en kebab-case, en anglais comme les
  conventions existantes.

## Convention stub honnête

Un emplacement du plan de la bibliothèque peut exister avant son
contenu. Dans ce cas, la convention se déclare en attente plutôt que
de simuler des règles :

```md
---
name: <nom-kebab-case>
description: <Ce qu'elle couvrira, en une phrase.> Stub déclaré, pas encore applicable. Declared stub, not yet applicable.
---

# <Nom Lisible>

> Convention à venir : <ce qu'elle couvrira, en une phrase>.
> Cet emplacement fait partie du plan de la bibliothèque ;
> il sera rempli lorsqu'un projet ou une transposition le demandera.
```

Un stub n'est pas une convention applicable : au registry, il reste
en `status: draft`, `maturity: experimental`, et sa description dit
qu'il s'agit d'un emplacement en attente. Ne jamais rédiger de règles
de remplissage pour faire « plein » : des règles inventées sans
projet ni transposition qui les éprouve deviennent des contraintes
fausses. Même honnêteté pour une transposition de stack manquante :
elle se dit, elle ne s'improvise pas.

## Sections obligatoires d'une convention remplie

`Objet et périmètre`, les règles regroupées par thème, `Exceptions et
arbitrages`, `Articulation` (avec les conventions, skills, policies
et schémas voisins). Une section `Transposition par stack` est
obligatoire pour une convention transversale déclinée par technologie,
et une section `Validation` quand le respect des règles se contrôle.

## Convention à copier

```md
---
name: <nom-kebab-case-sans-suffixe>
description: <Ce que la convention régit et à quels projets, en une ou deux phrases.> <Same in English, keywords.>
---

# <Nom Lisible de la Convention>

## Objet et périmètre

<Ce que la convention régit, à quels projets et quelles technologies
elle s'applique, et ce qu'elle ne régit pas — en nommant la ressource
voisine qui couvre le reste. Une convention transversale énonce la
règle commune une fois ; les conventions de stack la déclinent sans
la recopier.>

## <Premier thème de règles>

- <Règle énoncée à l'impératif ou au présent normatif, vérifiable :
  on peut constater si un projet la respecte ou non.>
- <Règle suivante, avec sa raison quand elle n'est pas évidente.>

## <Thème suivant>

- <...>

## Transposition par stack

<Pour chaque stack concernée : comment la règle commune s'y décline
concrètement, sans dupliquer la règle. Une stack non encore
transposée est dite telle, pas improvisée.>

## Exceptions et arbitrages

- Une exception se décide et se documente (décision enregistrée, ADR
  si elle est structurante), elle ne se pratique pas en silence.
- <Cas d'exception connus et leur condition.>
- En cas de conflit avec une policy, la policy prévaut ; en cas de
  conflit entre conventions, l'arbitrage suit la policy
  human-in-the-loop.

## Validation

- <Contrôle constatable du respect des règles, automatisable quand
  c'est possible : outillage, commande, contrôle CI.>

## Articulation

- <Convention, skill, policy ou schéma voisin> : <répartition des
  responsabilités, sans recouvrement>.
```

## Règles de rédaction

- **Règles vérifiables** : chaque règle permet de constater un
  respect ou un écart. Éviter les formulations d'intention
  (« veiller à », « autant que possible ») sans critère.
- **Une règle, un endroit** : la règle commune vit dans la convention
  transversale ; les déclinaisons renvoient à elle. Deux copies d'une
  règle finissent toujours par diverger.
- **Raisons courtes** : dire pourquoi quand la règle peut sembler
  arbitraire ; une règle comprise est une règle tenue, et son
  exception éventuelle se juge sur sa raison.
- **Standards adoptés plutôt que réinventés** : quand un standard
  établi couvre le sujet (Conventional Commits, SemVer, Keep a
  Changelog, Conventional Comments, MADR, Diátaxis…), la convention
  l'adopte et dit comment il s'applique ici, au lieu d'en décrire une
  variante maison incompatible avec l'outillage.
- **Aucun projet réel** : exemples génériques uniquement, aucun nom,
  aucune donnée, aucun secret. Une règle née d'un projet est
  généralisée avant d'entrer dans la bibliothèque.
- **Honnêteté d'état** : stub déclaré, transposition manquante dite,
  règle non éprouvée présentée comme telle au registry.

## Critères de qualité

- [ ] Frontmatter `name`/`description` présent et honnête ; périmètre
      borné, voisins nommés, aucun recouvrement silencieux.
- [ ] Règles vérifiables, exceptions et voie d'arbitrage écrites.
- [ ] Aucun nom de projet réel, aucun secret, exemples génériques.

## Checklist registry (commune à toutes les ressources)

- [ ] `id` conforme à la famille (suffixe `-agent`, `-skill`,
      `-convention`, `-workflow`, `-template`…), `path` existant.
- [ ] Description registry d'une ligne, honnête sur l'état : stub,
      générique non spécialisé ou non éprouvé se dit.
- [ ] Tags, technologies normalisées (liste vide si transversal ou
      générique), capabilities en kebab-case, dependencies
      existantes.
- [ ] `status: draft`, `maturity: experimental` tant que la ressource
      n'est pas éprouvée ; passer en `active` est une décision
      humaine explicite.
- [ ] Commits focalisés en ajout sélectif, contrôle secrets avant
      commit ; jamais d'ajout global aveugle comme règle.
