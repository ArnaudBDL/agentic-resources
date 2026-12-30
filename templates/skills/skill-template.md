# Gabarit de skill

> **Mode d'emploi du gabarit** (à supprimer dans le fichier produit) :
> copier le bloc ci-dessous dans `skills/<domaine>/<nom>/SKILL.md`
> (ou `skills/<domaine>/<techno>/<nom>/SKILL.md` pour un skill
> technologique), remplacer chaque passage entre chevrons et supprimer
> ce mode d'emploi.
>
> Un skill est une procédure réutilisable qu'un agent applique ; un
> rôle durable est un agent, un enchaînement de phases avec gates est
> un workflow, une règle permanente est une convention ou une policy.

## Format natif : Agent Skills

La ressource canonique suit le format ouvert **Agent Skills** : un
dossier par skill, un `SKILL.md` avec frontmatter YAML, et des
ressources annexes chargées à la demande (divulgation progressive).

```text
<nom-du-skill>/
├── SKILL.md        obligatoire : frontmatter + instructions
├── scripts/        optionnel : scripts exécutables du skill
├── references/     optionnel : documentation de référence détaillée
└── assets/         optionnel : gabarits, fichiers à copier
```

Contraintes du format, non négociables :

- **`name`** : identique au nom du dossier parent, kebab-case
  (`[a-z0-9-]`), **64 caractères maximum**, **sans double tiret**,
  ne commence ni ne finit par un tiret. C'est aussi l'identifiant
  registry sans le suffixe `-skill` (dossier `requirements-analysis`,
  registry `requirements-analysis-skill`).
- **`description`** : **1024 caractères maximum**, dit **quoi** fait
  le skill **et quand** l'utiliser, avec les situations et mots-clés
  de déclenchement en **français et en anglais** — le déclenchement
  est sémantique, les deux langues augmentent les chances d'être
  sélectionné à bon escient, et seulement à bon escient. Elle ne
  promet rien que le skill ne fait pas.
- **Corps** : moins de **500 lignes**. Au-delà, déplacer le détail
  dans `references/` et ne garder dans `SKILL.md` que la procédure et
  des renvois précis (« lire `references/<fichier>.md` quand… »).
- **`scripts/`** : uniquement des scripts réellement utilisés par la
  procédure, testés, sans secret ni chemin propre à un projet.
  **`assets/`** : gabarits à instancier, pas de la documentation.
  Un dossier annexe vide ne se crée pas.

## Règle d'honnêteté des skills génériques

Un skill technologique qui n'a pas encore été spécialisé pour sa
technologie **se déclare générique** dans son corps, dès l'objectif :

> Ce skill est un gabarit générique non encore spécialisé pour
> <technologie>. Il décrit la procédure commune ; il doit être relu
> et spécialisé — commandes, conventions et pièges propres à
> <technologie> vérifiés — avant d'être présenté ou sélectionné comme
> un skill <technologie>.

Conséquences obligatoires :

- Ne jamais déguiser un contenu générique en expertise technologique :
  pas de commandes inventées, pas de convention attribuée à la
  technologie sans vérification, pas de version supposée.
- Au registry, un skill générique non spécialisé reste en
  `status: draft`, `maturity: experimental`, et sa description le
  dit ; sa liste de technologies ne revendique pas la technologie.
- La spécialisation est une revue explicite : remplacer les passages
  génériques par la matière vérifiée de la technologie, adapter les
  exemples, puis seulement retirer la déclaration de généricité.
- Même honnêteté pour un stub : un emplacement en attente se déclare
  tel, il ne simule pas une procédure.

## Sections obligatoires

`Objectif`, `Entrées`, `Instructions` (étapes numérotées),
`Contraintes`, `Résultat attendu`. Ajouter une section de contrôle
(checklist) dès que le skill produit un artefact vérifiable.

## Skill à copier

```md
---
name: <nom-du-dossier, kebab-case, 64 caractères max, sans double tiret>
description: <Ce que le skill fait>. Utiliser pour <situations d'emploi, mots-clés FR>. <What it does in English, use when <trigger situations, EN keywords>.>
---

# <Nom Lisible du Skill>

## Objectif

<Le résultat que l'application du skill produit, en un paragraphe.
Dire ce que le skill ne décide pas et ne remplace pas. Pour un skill
technologique non spécialisé, insérer ici la déclaration de
généricité de la règle d'honnêteté.>

## Entrées

Selon leur disponibilité :

- <entrée 1> ;
- <entrée 2> ;
- les conventions et policies applicables.

Une entrée absente ne doit pas être inventée : identifier si elle est
bloquante ou si le travail peut avancer sans risque, et le dire.

## Instructions

### 1. <Première étape>

- <Action vérifiable.>
- <Action vérifiable.>

### 2. <Étape suivante>

- <...>

### <Dernière étape>. Préparer la suite

- Présenter le résultat et les questions ouvertes.
- Identifier ce dont l'étape suivante (agent, workflow, humain) a
  besoin ; le suivi du travail vit dans GitHub Issues/Projects.

## Contraintes

- Ne pas inventer <les faits, exigences ou résultats du domaine>.
- Ne pas modifier un périmètre validé sans autorisation ; génération
  non destructive : inventaire et accord avant tout écrasement.
- Ne pas confondre une proposition avec un élément accepté.
- Respecter les policies et conventions applicables, notamment
  human-in-the-loop pour les arbitrages.

## Résultat attendu

- <Résultat vérifiable 1.>
- <Résultat vérifiable 2.>
- Hypothèses, questions ouvertes et arbitrages nécessaires explicites.
```

## Critères de qualité

- [ ] `name` = nom du dossier, ≤ 64 caractères, sans double tiret ;
      `description` ≤ 1024 caractères, quoi + quand, FR + EN.
- [ ] Corps < 500 lignes ; détail éventuel en `references/`, scripts
      testés en `scripts/`, gabarits en `assets/`, aucun dossier
      annexe vide.
- [ ] Étapes actionnables par un agent qui découvre le skill : aucune
      étape ne suppose un contexte non déclaré en `Entrées`.
- [ ] Skill technologique : soit spécialisé et vérifié, soit déclaré
      générique selon la règle d'honnêteté, description registry
      comprise.
- [ ] Aucun nom de projet réel, aucun secret, exemples génériques.
- [ ] Aucune commande présentée comme règle si elle contourne les
      policies (ajout Git sélectif, contrôle secrets avant commit,
      jamais d'ajout global aveugle).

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
