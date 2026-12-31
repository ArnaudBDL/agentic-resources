---
name: documentation
description: Documentation légère du quotidien — README racine, docs/ typé Diátaxis à la demande, aide-mémoire commandes par stack, architecture arc42/C4 allégée, ADR MADR, runbooks, CHANGELOG ; profil reprise numéroté optionnel pour la passation. Lightweight everyday project documentation, command cheatsheets, ADR, runbooks and an optional numbered handover profile.
status: draft
maturity: experimental
---

# Documentation de projet

## Objet et périmètre

Cette convention définit la documentation d'un projet au quotidien :
légère, utile le jour même, tenue dans le dépôt, à jour dans le même
cycle que le code. Elle s'applique à tout projet applicatif, quelle
que soit la stack.

Le besoin premier qu'elle sert est concret : **se retrouver**. Quelle
commande lancer, à quel moment ; où vit quoi ; comment démarrer,
déployer, diagnostiquer. La documentation exhaustive de passation
existe aussi, mais comme **profil optionnel** (voir « Profil reprise »),
pas comme défaut imposé à chaque projet.

Elle ne remplace ni les spécifications fonctionnelles, ni le suivi de
tâches (GitHub Issues/Projects, partout, y compris pour les tâches de
documentation), ni les décisions d'architecture — elle organise leur
place et renvoie vers eux.

## Racine du projet

La racine de référence d'un projet créé est :

```text
<projet>/
├── .git/        versionnement
├── .ai/         travail de l'agent : contexte, cadrage, notes
├── app/        l'application (mono) — apps/<nom>/ si multi justifié
├── docker/      conteneurisation
├── .database/   données de la base (volume), ignorées par Git
├── docs/        documentation du projet (cette convention)
├── README.md    point d'entrée humain
├── AGENTS.md    point d'entrée agent, court, commandes et pointeurs
└── .github/     ce que Copilot et GitHub chargent nativement
```

- `.ai/` garde le travail de l'agent (contexte, cadrage, notes de
  session). Ce qu'un outil doit charger automatiquement vit à son
  emplacement natif : `AGENTS.md` à la racine, instructions scopées
  et agents dans `.github/`, jamais une copie dans `.ai/`.
- `docs/` est la documentation durable, relue et versionnée comme du
  code. Une note de travail d'agent n'est pas de la documentation ;
  quand elle devient un fait durable, elle est promue dans `docs/`
  (ou en ADR) et la note peut disparaître.

## Cœur léger : ce qui existe toujours

### README racine

Le `README.md` racine est la porte d'entrée, pas un sommaire de tout.
Il tient en une page et répond, dans l'ordre :

1. ce qu'est le projet, en deux ou trois lignes ;
2. prérequis et démarrage local, avec les vraies commandes ;
3. commandes du quotidien les plus fréquentes, ou renvoi vers
   l'aide-mémoire commandes ;
4. liens vers `docs/`, le `CHANGELOG.md` et les fichiers de santé
   communautaire présents (`CONTRIBUTING.md`, `SECURITY.md`…).

Un README qui décrit un démarrage qui ne fonctionne plus est un bug :
il se corrige dans le même cycle que le changement qui l'a périmé.

### Aide-mémoire commandes

Chaque stack du projet a son aide-mémoire commandes :
`docs/commands/<stack>.md` (ou `docs/commands.md` si une seule stack).
C'est la pièce centrale de la documentation du quotidien : pour chaque
commande, **quand** l'utiliser, ses prérequis, son effet, ses pièges.
Exemple type : les commandes d'un framework, nombreuses et pas
toujours en tête — l'aide-mémoire dit quelle commande à quel moment
du travail (démarrer, générer, migrer, vider un cache, diagnostiquer,
tester).

- Gabarit : `templates/documentation/commands/commands-cheatsheet-template.md` ;
  exemple rempli : `templates/documentation/commands/symfony-commands.md`.
- On y met les commandes réellement utilisées dans le projet, pas le
  catalogue complet de l'outil ; une commande jamais lancée n'y a pas
  sa place.
- Les commandes destructrices ou d'environnement partagé portent leur
  avertissement dans la ligne même, pas en note de bas de page.

### CHANGELOG

`CHANGELOG.md` à la racine, au format **Keep a Changelog** : section
`Unreleased` en tête, puis une section par version datée, rubriques
`Added` / `Changed` / `Deprecated` / `Removed` / `Fixed` / `Security`.
Le numéro de version suit **SemVer** ; les messages de commit suivent
**Conventional Commits**, ce qui rend le bump et les notes de version
dérivables plutôt que devinés. Le changelog s'écrit pour le lecteur
(utilisateur, client, repreneur), pas comme un journal de commits.

## `docs/` typé à la demande (Diátaxis)

Au-delà du cœur léger, `docs/` grandit par besoin, typé selon
**Diátaxis** — quatre types de documents, quatre intentions, jamais
mélangées dans un même texte :

| Type | Intention | Dossier | Quand le créer |
|---|---|---|---|
| Guide d'usage | accomplir une tâche | `docs/guides/` | un parcours guidé d'utilisation existe |
| Guide pratique (how-to) | accomplir une tâche | `docs/how-to/` | une procédure récurrente mérite d'être écrite |
| Référence | consulter un fait | `docs/reference/` | API, configuration, aide-mémoire commandes |
| Explication | comprendre pourquoi | `docs/explanation/` | un choix ou un concept demande du recul |

Règles :

- **À la demande** : on ne crée un dossier que lorsqu'un premier
  document de ce type existe. Pas d'arborescence vide « au cas où »,
  pas de chapitre rempli de texte d'attente.
- Un document a un seul type. Un how-to qui explique longuement le
  pourquoi renvoie vers l'explication ; une référence ne raconte pas
  un parcours.
- `docs/README.md` est l'index : il liste ce qui existe, par type, et
  signale ce qui est volontairement absent. C'est lui qu'on lit pour
  savoir où chercher.

## Architecture légère (arc42 / C4)

Quand le projet dépasse ce qu'un README peut porter, `docs/architecture/`
accueille une description d'architecture **allégée**, inspirée d'arc42
et de C4, limitée à ce qui sert :

- contexte et périmètre : à qui le système sert, ses voisins externes ;
- vue conteneurs (C4 niveau 2) : applications, bases, services, flux —
  en diagramme Mermaid versionné, pas en image figée ;
- décisions structurantes : renvoi vers les ADR, pas de duplication ;
- qualité et risques connus, quand ils sont réels et nommés.

Les niveaux C4 3 (composants) et 4 (code) ne se documentent que si un
lecteur en a démontré le besoin ; le code reste la référence du détail.
Un diagramme qui ne correspond plus au réel est corrigé ou retiré dans
le même cycle que le changement qui l'a périmé.

## Décisions : ADR au format MADR

Toute décision structurante et coûteuse à défaire (technologie,
frontière de service, modèle de données, authentification,
hébergement, contrat public) est enregistrée en ADR dans `docs/adr/`,
au format **MADR**, un fichier par décision :
`docs/adr/NNNN-titre-en-kebab-case.md`, numéro jamais réutilisé.
Gabarit : `templates/documentation/architecture/adr-template.md`.

- Un ADR accepté est **immuable** : on ne le réécrit pas pour changer
  la décision, on en écrit un nouveau qui le remplace (supersession),
  et l'ancien pointe vers lui.
- `docs/adr/README.md` est l'index, généré ou tenu à la main, une
  ligne par ADR : numéro, titre, statut.
- Un choix courant et réversible se documente dans le code, la tâche
  ou le message de commit, pas en ADR : un journal noyé sous le
  trivial ne protège plus l'essentiel.

## Runbooks d'exploitation

`docs/runbooks/` accueille les procédures d'exploitation : déployer,
restaurer, diagnostiquer un incident, renouveler un certificat. Un
runbook s'écrit pour être suivi sous pression, par quelqu'un qui ne
connaît pas le système par cœur : symptôme, diagnostic, résolution,
prévention, et la date de dernière vérification.

- **Dans un dépôt privé, un runbook contient les vraies commandes**,
  avec les vrais noms de services et d'environnements du projet :
  un runbook sur-assaini, plein de placeholders, est inutilisable au
  moment où on en a besoin. Les placeholders ne servent que dans les
  gabarits de la bibliothèque et les exemples génériques.
- **Les secrets, eux, ne s'écrivent jamais**, même en dépôt privé :
  ni mot de passe, ni clé, ni jeton, ni valeur de variable sensible.
  On documente le nom, le rôle et le canal d'obtention (gestionnaire
  de secrets), jamais la valeur. Même règle pour les comptes réels et
  les données personnelles ou client.
- Après chaque incident, on ajoute ou corrige la fiche qui aurait
  fait gagner du temps, dans le même cycle que la résolution.

## Profil reprise (optionnel)

Pour la **reprise et la passation de projet** — reprendre un projet
existant, le livrer à un client ou à un autre développeur, documenter
une exploitation — le plan numéroté `00` à `19` plus `99` reste
disponible comme profil : accès, environnements, déploiement,
monitoring, dépannage, glossaire, numéros stables identiques d'un
projet à l'autre, absences tracées.

- Il se choisit explicitement (reprise, passation, exigence client),
  il ne s'impose pas au quotidien.
- Présentation, conditionnalité et correspondance avec arc42/Diátaxis :
  `templates/documentation/reprise/README.md`.
- Instanciation de référence : `docs/pages/NN_slug.md` (00 à 19,
  numéros stables d'un projet à l'autre), `99_appendix.md`,
  `99_memo.md` (aide-mémoire commandes par thème : maker, entités,
  formulaires, debug, assets, authentification, traductions…),
  visuels dans `docs/assets/`, index des pages dans le README
  racine. Les liens de navigation entre pages sont vérifiés comme
  le reste : un lien vers un ancien nom de fichier est un bug.
- Le cœur léger continue d'exister à côté : README racine,
  aide-mémoire commandes, ADR et CHANGELOG ne sont pas remplacés par
  le profil, ils sont référencés par lui.

### Correspondance profil reprise ↔ arc42 / Diátaxis

| Chapitres du profil | Équivalent cœur léger |
|---|---|
| 00 introduction, 03 architecture | `docs/architecture/` (arc42 contexte + C4), explication |
| 01 accès, 07 environnements, 10 configuration | référence (`docs/reference/`), sans secrets |
| 02 dépôt, 17 contribution, 18 conventions | README racine, `CONTRIBUTING.md`, conventions appliquées |
| 04 frontend, 05 backend, 06 base de données, 11 build | référence + aide-mémoire commandes de la stack |
| 08 Docker, 09 reverse-proxy | référence d'exploitation, `docker/` du projet |
| 12 sécurité | `SECURITY.md` + explication ; principes, jamais de valeurs |
| 13 CI/CD, 14 déploiement, 15 monitoring, 16 dépannage | `docs/runbooks/` (how-to d'exploitation) |
| 19 glossaire | référence, un seul glossaire par projet |
| 99 annexes (dont ADR) | `docs/adr/` MADR + index ; annexes restantes en référence |

## Docs-as-code

La documentation est du code : versionnée, relue en demande de fusion,
contrôlée par l'outillage.

- **Liens** : relatifs entre documents du dépôt ; un vérificateur de
  liens tourne en intégration continue quand le projet en a une —
  un lien mort est un échec de contrôle, pas une coquille tolérée.
- **Markdown** : markdownlint (ou équivalent) avec la configuration
  du projet versionnée ; le formatage suit
  `conventions/general/formatting.md`.
- **Diagrammes** : en code (Mermaid, C4 en Mermaid) dans le document
  qui les explique, jamais en image binaire sans source.
- **Propriétaire** : `CODEOWNERS` désigne un responsable par zone de
  `docs/` dès que plusieurs personnes écrivent ; la relecture d'un
  changement de documentation suit les mêmes règles que le code
  (Conventional Comments en revue).
- **Génération non destructive** : générer ou régénérer de la
  documentation ne détruit jamais un contenu humain existant sans
  inventaire préalable et accord sur le périmètre ; en cas de doute,
  on propose un diff, on n'écrase pas.

## Règles de tenue

- **Même cycle que le code.** Un changement qui modifie un fait
  documenté (commande, environnement, architecture, procédure) met à
  jour le document concerné dans la même livraison ; la revue le
  vérifie comme elle vérifie les tests. Qui change, documente.
- **« À confirmer » plutôt qu'invention.** Une information non
  vérifiée porte la mention « à confirmer » avec la question ouverte
  associée ; elle n'est jamais présentée comme un fait. Un fait vient
  du code, de la configuration versionnée ou d'un contexte validé —
  pas d'une intention, d'une habitude supposée ou d'un projet voisin.
- **Une place pour chaque sujet.** On ne duplique pas entre documents,
  on renvoie par lien relatif. Deux copies d'un fait finissent par
  diverger.
- **Court et exact plutôt que long et périmé.** Une section sans
  contenu réel se retire ; les placeholders d'un gabarit ne survivent
  pas à la première rédaction réelle.
- **Honnêteté d'état.** Un document en attente se déclare tel (stub
  assumé, section « à écrire » tracée dans l'index) plutôt que de
  simuler un contenu. Même règle pour les ressources de la
  bibliothèque : stub déclaré, skill générique déclaré.
- **Langue** : celle de l'équipe et du client, choisie une fois,
  notée dans `docs/README.md`, tenue partout ; les noms de fichiers
  restent en kebab-case sans accents
  (`conventions/general/naming.md`).
- **Fraîcheur** : les documents d'exploitation (runbooks, accès,
  environnements) portent leur date de dernière vérification ; à
  chaque jalon (mise en production, reprise, arrivée d'un membre), on
  les confronte au réel.

## Articulation

- `skills/methodology/project-documentation/SKILL.md` : la procédure
  qui produit et met à jour cette documentation, cœur léger et profil
  reprise, sans inventer.
- `templates/documentation/commands/` : gabarit d'aide-mémoire et
  exemple Symfony rempli.
- `templates/documentation/reprise/README.md` : le profil numéroté de
  passation et sa correspondance.
- `templates/documentation/architecture/adr-template.md` : gabarit
  MADR.
- `conventions/general/naming.md` et
  `conventions/general/formatting.md` : noms de fichiers, formatage
  Markdown.
- Le suivi des tâches de documentation vit dans GitHub
  Issues/Projects, comme le reste du travail ; la documentation
  décrit l'état, l'issue décrit le travail à faire.
