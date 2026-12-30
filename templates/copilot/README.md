# Gabarits Copilot — installation et test

Gabarits prêts à copier pour projeter la bibliothèque aux formats
natifs Copilot / VS Code (voir
`conventions/general/copilot-projection.md`). Statut : draft,
maturité experimental — à tester avant de passer en active.

## 1. Point d'entrée utilisateur (à faire une fois)

Copier, en adaptant le chemin du clone local de la bibliothèque :

- `user-agent/project-init.agent.md` → `~/.copilot/agents/project-init.agent.md`
- `user-skill/project-init/` → `~/.copilot/skills/project-init/`
  (le dossier entier ; `name: project-init` = nom du dossier)

L'agent est le déclencheur principal ; le skill offre la même
procédure en slash-command `/project-init`. Installer les deux est
possible, ils ne se contredisent pas.

## 2. Test dans VS Code (première chose à vérifier)

1. Créer un dossier vide, l'ouvrir dans VS Code.
2. Ouvrir le chat Copilot, vérifier que l'agent `project-init`
   apparaît dans le sélecteur d'agents (et/ou taper `/project-init`
   pour voir le skill).
3. Le lancer : il doit d'abord regarder le dossier (vierge ou
   existant), puis mener l'interview adaptative — pas générer de
   fichiers avant le plan validé.
4. Vérifier qu'il lit bien le clone local de la bibliothèque
   (BOOTSTRAP, registry) au chemin indiqué dans le fichier copié.

Si l'agent n'apparaît pas : vérifier l'emplacement
(`~/.copilot/agents/`), l'extension `.agent.md`, le frontmatter
YAML, et rouvrir le chat. Si le skill n'apparaît pas : vérifier
que le dossier s'appelle exactement comme le `name` du
frontmatter.

## 3. Projection dans un projet

Le dossier `project/` contient les gabarits à installer dans un
projet généré, après adaptation (commandes réelles, stacks
retenues, `applyTo` réels) :

- `project/AGENTS.md` → racine du projet, court ;
- `project/.github/instructions/` → instructions scopées par stack ;
- `project/.github/agents/` → agents du projet ;
- `project/.github/skills/` → skills du projet (`name` = dossier) ;
- `project/.vscode/` → réglages et extensions recommandées.

Ne jamais écraser un fichier existant : montrer le diff, valider,
rapporter créés / préservés / non générés.
