---
name: resource-installer
description: installer et synchroniser les agents, skills et conventions du dépôt agentic-resources dans un projet cible. utiliser lors de l'initialisation ou de la mise à jour des ressources agentiques d'un projet.
---

# Resource Installer

## Objectif

Installer et synchroniser les ressources agentiques
provenant du dépôt `ArnaudBDL/agentic-resources`.

Utiliser les capacités natives de manipulation
des fichiers de l'assistant IA.

Ne pas créer de programme d'installation dédié.

## 1. Identification

Identifier :

- Le dépôt source.
- Le projet cible.
- L'assistant IA utilisé.
- Les ressources sélectionnées.
- Les emplacements d'installation.

Vérifier que le dépôt source est accessible.

Ne jamais modifier les ressources originales.

## 2. Préparation

Avant toute installation :

1. Examiner les ressources sélectionnées.
2. Lire leurs instructions.
3. Identifier leurs dépendances.
4. Vérifier leur compatibilité avec l'assistant IA.
5. Examiner les fichiers existants dans le projet cible.
6. Identifier les éventuels conflits.

Ne jamais écraser silencieusement un fichier existant.

## 3. Installation des agents

Pour chaque agent sélectionné :

1. Lire sa définition originale.
2. Identifier son rôle et ses responsabilités.
3. Déterminer le format attendu par l'assistant IA.
4. Adapter le format si nécessaire.
5. Copier le fichier dans le projet cible.
6. Vérifier son contenu.

### GitHub Copilot

Installer les agents dans :

`.github/agents/`

Utiliser le format :

`<nom-agent>.agent.md`

Conserver les instructions et responsabilités
définies dans la ressource originale.

Adapter uniquement les éléments nécessaires
à la compatibilité et au contexte du projet.

## 4. Installation des skills

Pour chaque skill sélectionné :

1. Lire son fichier SKILL.md.
2. Identifier ses ressources complémentaires.
3. Vérifier ses dépendances.
4. Copier le répertoire complet.
5. Préserver son organisation interne.
6. Vérifier les références entre fichiers.

### GitHub Copilot

Installer les skills dans :

`.github/skills/<nom-skill>/`

Chaque skill doit conserver son fichier :

`SKILL.md`

Ne jamais copier uniquement SKILL.md
si le skill dépend d'autres fichiers.

## 5. Installation des conventions

Identifier les conventions applicables au projet.

Ne sélectionner que les conventions pertinentes.

### GitHub Copilot

Intégrer les instructions générales dans :

`.github/copilot-instructions.md`

Si ce fichier existe déjà :

1. Lire son contenu.
2. Identifier les instructions existantes.
3. Détecter les éventuelles contradictions.
4. Préserver les règles déjà définies.
5. Proposer une résolution en cas de conflit.

Ne jamais remplacer intégralement
les instructions existantes sans autorisation.

## 6. Adaptation au projet

Les ressources installées peuvent être adaptées :

- Aux technologies utilisées.
- À l'architecture du projet.
- Aux conventions locales.
- Aux outils disponibles.
- Aux contraintes spécifiques.

Ces adaptations doivent rester dans le projet cible.

Ne jamais reporter automatiquement
ces modifications dans agentic-resources.

## 7. Suivi des installations

Maintenir **un seul** manifeste de provenance des ressources
installées : c'est la source unique de vérité sur ce qui a été
copié dans le projet, sa révision source et ses adaptations
locales. Aucun autre fichier de provenance à côté (voir
`conventions/general/copilot-projection.md`, point
« Provenance », qui renvoie ici).

### Emplacement selon l'outil IA retenu

- **Copilot** : `.github/agentic-resources.lock.json`
- **Autre IA** : `.ai/agentic-resources.lock.json`

Même nom, même structure, un seul emplacement : celui des
copies locales du projet.

Structure :

{
  "schemaVersion": 1,
  "source": "ArnaudBDL/agentic-resources",
  "resources": []
}

Pour chaque fichier installé, enregistrer :

- Son chemin dans le dépôt source.
- Son chemin dans le projet cible.
- Son empreinte SHA-256 après installation.

Enregistrer également la révision du dépôt source
lorsqu'elle est disponible.

Calculer les empreintes réelles des fichiers.
Ne jamais utiliser de valeurs fictives.

## 8. Synchronisation

Lorsqu'une mise à jour est demandée :

1. Lire le manifeste existant.
2. Identifier les ressources installées.
3. Comparer les fichiers avec leurs empreintes.
4. Examiner les nouvelles versions disponibles.
5. Détecter les modifications locales.
6. Identifier les conflits éventuels.

### Fichiers non modifiés localement

Mettre à jour les fichiers depuis la source.

Actualiser leurs empreintes dans le manifeste.

### Fichiers modifiés localement

Ne pas les écraser automatiquement.

Présenter les différences au développeur.

Proposer :

- Conserver la version locale.
- Fusionner les modifications.
- Remplacer par la version centrale.

Appliquer uniquement la décision retenue.

### Ressources devenues inutiles

Ne jamais les supprimer automatiquement.

Présenter les suppressions proposées
et demander une validation.

## 9. Validation

Après l'installation ou la synchronisation :

1. Vérifier l'existence des fichiers.
2. Vérifier leur emplacement.
3. Contrôler leur format.
4. Vérifier les dépendances.
5. Contrôler les références internes.
6. Vérifier le manifeste.
7. Identifier les erreurs restantes.

## 10. Compte rendu

Présenter :

- Les ressources installées.
- Les ressources mises à jour.
- Les ressources ignorées.
- Les fichiers créés.
- Les fichiers modifiés.
- Les conflits rencontrés.
- Les opérations non réalisées.

Ne jamais annoncer une installation réussie
sans avoir vérifié les opérations effectuées.

## Restrictions

- Ne jamais modifier le dépôt central.
- Ne jamais installer toutes les ressources par défaut.
- Ne jamais supprimer les personnalisations locales.
- Ne jamais écraser un fichier sans vérification.
- Ne jamais inventer une ressource manquante.
- Ne jamais installer dans un autre projet que la cible.
- Ne jamais effectuer de commit ou de push sans autorisation.
- Ne jamais développer de CLI ou de programme d'installation.

L'installation doit être réalisée directement
par l'assistant IA à l'aide de ses outils disponibles.

## .gitignore du projet cible

Lors de l'installation, vérifier que le projet cible possède le
`.gitignore` de référence (`templates/code/gitignore/.gitignore`)
à sa racine, selon la convention
`conventions/general/gitignore.md`. S'il est absent ou partiel,
l'installer ou le compléter en préservant les règles locales.
