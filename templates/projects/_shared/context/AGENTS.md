# Instructions pour les agents — TODO nom du projet

Ce fichier est le point d'entrée des agents IA de ce projet.
Il s'installe à la racine du projet. Il oriente, il ne duplique
pas : le contexte vit dans `00-META/context/`, les règles dans
`00-META/governance/` et dans les ressources installées.

## Ordre de lecture obligatoire

Avant toute tâche, lire dans cet ordre :

1. `00-META/context/identity.md` — ce qu'est le projet.
2. `00-META/context/vision.md` — où il va, ce qui est hors
   périmètre.
3. `00-META/context/framing.md` — confirmé / non confirmé.
4. `00-META/context/stack.yml` — le profil technique (contrat
   machine ; les clés font foi).
5. `00-META/context/architecture.md` — les couches et leurs
   responsabilités.
6. `00-META/context/open-arbitrations.md` — ce qui n'est pas
   tranché : ne jamais le décider en silence.
7. `00-META/context/risks.md` — les risques confirmés.
8. Les règles de `00-META/governance/` applicables à la tâche.
9. Le skill de la technologie concernée et le playbook du type de
   tâche (feature, bugfix, migration, release, review).

Ne pas reposer une question dont la réponse est dans ces
documents. Ce qui n'y est pas n'est pas un fait du projet.

## Sélection des skills

- Utiliser uniquement les skills des technologies présentes dans
  `stack.yml`, plus les skills transverses kanban et specs.
- Un skill générique de repli se déclare comme tel : le signaler,
  ne pas le présenter comme une expertise de la technologie.
- Les ressources communes viennent de la bibliothèque
  `agentic-resources` ; ne pas les recopier ni les modifier
  localement sans le documenter comme adaptation du projet.

## Workflow du projet

```text
cadrage → specs → kanban → implémentation → review → completion
```

1. **Cadrage** : le besoin est confirmé dans `00-META/context/`
   avant toute spec. Une question ouverte devient une arbitration,
   pas une hypothèse silencieuse.
2. **Specs** : chaque feature a une spécification dans
   `03-PRODUCT/` avant de devenir des tâches.
3. **Kanban** : le travail vit dans le board du projet
   (`03-PRODUCT/kanban/`) ; une tâche sans spec ne part pas en
   implémentation.
4. **Implémentation** : dans `04-ENGINEERING/`, en respectant les
   couches de `architecture.md` et les conventions des
   technologies du profil.
5. **Review** : relecture selon le playbook review du projet,
   sévérités explicites, avant de déclarer une tâche terminée.
6. **Completion** : critères d'acceptation vérifiés, contexte et
   board mis à jour dans le même cycle, compte rendu honnête de
   ce qui a été fait et vérifié.

Aucune génération de code avant que le cadrage et la spec de la
feature existent.

## Git

- Ajout **sélectif** des fichiers : nommer les chemins ajoutés,
  relire ce qui part dans le commit.
- **Jamais `git add .`** : un ajout global embarque secrets,
  fichiers temporaires et travail non relu.
- Commits focalisés, messages qui disent quoi et pourquoi.
- Le `.gitignore` de référence de la bibliothèque est à la racine
  avant le premier commit ; aucun secret dans un fichier versionné.
- Ne jamais écraser un fichier existant lors d'une génération ou
  d'une complétion : créer ce qui manque, préserver ce qui existe,
  rapporter créés/préservés.

## Validation humaine

Les décisions qui engagent le projet, les arbitrations ouvertes,
les actions irréversibles et les versions à épingler suivent la
policy human-in-the-loop de la bibliothèque : signaler, proposer,
attendre la validation explicite de l'humain.

## Règles du projet

- Ne pas inventer de fait de projet manquant : le signaler comme
  question ouverte.
- Une arbitration ouverte n'est pas un fait confirmé ; une
  arbitration acceptée devient un fait quand elle est reflétée
  dans les documents concernés ; une arbitration abandonnée ne
  se réintroduit pas sans demande explicite.
- Les risques confirmés vivent dans `00-META/context/risks.md` ;
  ce fichier ne sert ni aux décisions ouvertes ni aux tâches.
  Une mitigation qui demande du code devient une tâche kanban ;
  une mitigation qui demande un choix devient une arbitration.
- Les décisions durables vivent dans `00-META/decisions/`.
- Le code exécutable vit dans `04-ENGINEERING/` ; les couches
  client, serveur, shell et livraison restent séparées.
- Quand la vérité du projet change, mettre à jour le contexte ou
  la gouvernance dans le même cycle.
