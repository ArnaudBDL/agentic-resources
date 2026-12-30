# Gabarits `.ai/` — dossier de travail de l'agent

À installer dans `.ai/` du projet généré. `.ai/` garde le contexte,
le cadrage et les notes de l'agent ; ce que Copilot charge vit aux
endroits natifs (`AGENTS.md`, `.github/instructions/`,
`.github/agents/`, `.github/skills/`).

- `context.md` : état courant confirmé / non confirmé.
- `framing.md` : cadrage 5 temps, arbitrages, questions ouvertes.
- `installed-resources.md` : provenance des ressources installées.
- `stack.yml` : profil machine (schéma `project-profile`), à la
  racine de `.ai/`, gabarit dans `../stack.yml`.

Ne jamais y mettre de secret. Mettre à jour dans le même cycle que
le code et les décisions.
