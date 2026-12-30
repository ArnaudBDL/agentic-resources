# Initialisation d'un projet depuis agentic-resources

## Ce qu'est cette bibliothèque

`agentic-resources` est la source de référence : conventions,
skills, agents, workflows, policies, templates et schémas
réutilisables, catalogués dans `registry/index.yaml` puis un
catalogue par famille. Un projet généré reçoit une **projection**
des ressources sélectionnées, aux emplacements natifs de
l'assistant (voir `conventions/general/copilot-projection.md`).
Copilot n'indexe pas un dépôt externe : depuis un projet vide, le
déclencheur est l'agent `project-init` installé au niveau
utilisateur (`~/.copilot/agents/`, gabarits dans
`templates/copilot/`), qui pointe vers le clone local de la
bibliothèque.

## Ordre de lecture

Et seulement cela d'abord — divulgation progressive :

1. Ce document.
2. `registry/index.yaml`, puis les catalogues des familles utiles
   au moment de sélectionner (dépendances déclarées suivies).
3. `workflows/development/project-framing.md` (cadrage 5 temps).
4. `agents/development/project-init.md` (l'agent qui conduit).

## À l'ouverture d'un projet

L'agent regarde d'abord ce qui existe.

**Projet vierge** : interview adaptative (les questions dépendent
des réponses), cadrage multi-points de vue, choix des versions des
stacks pendant l'interview, plan de génération montré et validé,
puis génération non destructive. Racine créée : `.git`, `.ai`,
`apps`, `docker`, `docs`, plus `AGENTS.md` court, `.github/`
(instructions scopées, agents, skills, workflows), `.vscode/`,
`.gitignore` de référence avant le premier commit.

**Projet existant** : recadrage si le cadrage n'a pas été fait,
consolidation de l'existant, relecture des sources si besoin,
complétion depuis le profil machine (`.ai/stack.yml`) sans
réinterview complète. Jamais de régénération par-dessus :
plan d'abord, diff prévisualisé, application ensuite, rapport
créés / préservés / non générés.

## Rôles

- `agents/development/project-init.md` : conduit l'initialisation
  (découvrir → cadrer → planifier → appliquer).
- `skills/methodology/framing-interview/` : l'interview de cadrage.
- `skills/resource-installer/` : installe et adapte les ressources
  sélectionnées aux formats natifs, vérifie, trace la provenance
  dans `.ai/installed-resources.md`.
- `policies/human-in-the-loop.md` fait foi pour les validations
  humaines ; `policies/non-destructive-generation.md` pour le
  non-écrasement.

## Règles permanentes

- `.ai/` = dossier de travail de l'agent (contexte, cadrage,
  notes) ; le chargé automatiquement vit aux endroits natifs.
- Login User = adresse e-mail unique, quelle que soit la stack.
- Suivi de tâches GitHub Issues/Projects partout, visible dans
  VS Code.
- Versions choisies à l'interview, épinglées ensuite (lockfiles).
- Aucun projet réel cité dans la bibliothèque ; exemples
  génériques ; aucun secret ; faits non vérifiés = « à confirmer ».
- Ressources `draft`/`experimental` : sélection jamais silencieuse
  pour de la production sans validation humaine explicite.
