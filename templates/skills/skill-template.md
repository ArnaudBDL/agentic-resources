# Gabarit de skill

> **Mode d'emploi du gabarit** (à supprimer dans le fichier produit) :
> copier le bloc ci-dessous dans `skills/<domaine>/<nom>/SKILL.md`
> (ou `skills/<domaine>/<techno>/<nom>/SKILL.md` pour un skill
> technologique), remplacer chaque passage entre chevrons et supprimer
> ce mode d'emploi. Un skill est une procédure réutilisable qu'un
> agent applique ; un rôle durable est un agent, un enchaînement de
> phases avec gates est un workflow, une règle permanente est une
> convention ou une policy.

## Règles d'identité

- Le `name` du frontmatter est en kebab-case, sans suffixe : c'est
  l'identifiant registry sans `-skill` (exemple : frontmatter
  `requirements-analysis`, registry `requirements-analysis-skill`).
- La `description` commence par ce que le skill fait, puis « utiliser
  pour… » avec les situations d'emploi : c'est elle qui déclenche la
  sélection du skill.
- Le titre `#` est le nom lisible du skill.

## Règle d'honnêteté des skills technologiques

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
  technologie sans vérification.
- Au registry, un skill générique non spécialisé reste en
  `status: draft`, `maturity: experimental`, et sa description le dit.
- La spécialisation est une revue explicite : remplacer les passages
  génériques par la matière vérifiée de la technologie, adapter les
  exemples, puis seulement retirer la déclaration de généricité.

## Sections obligatoires

`Objectif`, `Entrées`, `Instructions` (étapes numérotées),
`Contraintes`, `Résultat attendu`. Ajouter une section de contrôle
(checklist) dès que le skill produit un artefact vérifiable.

## Skill à copier

```md
---
name: <nom-kebab-case-sans-suffixe>
description: <ce que le skill fait>. utiliser pour <situations d'emploi>.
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
  besoin.

## Contraintes

- Ne pas inventer <les faits, exigences ou résultats du domaine>.
- Ne pas modifier un périmètre validé sans autorisation.
- Ne pas confondre une proposition avec un élément accepté.
- Respecter les policies et conventions applicables, notamment
  human-in-the-loop pour les arbitrages.

## Résultat attendu

- <Résultat vérifiable 1.>
- <Résultat vérifiable 2.>
- Hypothèses, questions ouvertes et arbitrages nécessaires explicites.
```

## Critères de qualité avant inscription au registry

- [ ] Frontmatter `name` (kebab-case, sans suffixe) et `description`
      avec situations d'emploi ; titre lisible cohérent.
- [ ] Étapes actionnables par un agent qui découvre le skill : aucune
      étape ne suppose un contexte non déclaré en `Entrées`.
- [ ] Skill technologique : soit spécialisé et vérifié, soit déclaré
      générique selon la règle d'honnêteté, description registry
      comprise.
- [ ] Aucun nom de projet réel, aucun secret, exemples génériques.
- [ ] Aucune commande présentée comme règle si elle contourne les
      policies (ajout Git sélectif, contrôle secrets avant commit,
      jamais d'ajout global aveugle).
- [ ] Entrée registry créée : `id` avec suffixe `-skill`, description
      anglaise d'une ligne, `path` vers le `SKILL.md`, tags,
      technologies normalisées (liste vide si générique), capabilities,
      dependencies existantes, `status: draft`,
      `maturity: experimental` tant que le skill n'est pas éprouvé.
