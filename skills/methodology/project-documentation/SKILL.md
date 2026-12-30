---
name: project-documentation
description: Produit et met à jour la documentation légère d'un projet (README racine, aide-mémoire commandes par stack, docs/ Diátaxis à la demande, architecture arc42/C4 allégée, ADR MADR, runbooks, CHANGELOG) et, sur demande, le profil reprise numéroté 00-19+99 de passation, depuis le code et le contexte validé, sans inventer ni exposer de secret. Utiliser pour documenter un projet nouveau, se retrouver dans ses commandes, reprendre ou passer un projet, resynchroniser une documentation périmée. Writes and updates lightweight project documentation and command cheatsheets, plus the optional numbered handover profile, without inventing facts.
---

# Project Documentation

## Objectif

Produire et maintenir la documentation d'un projet selon la convention
`conventions/general/documentation.md` : d'abord le **cœur léger du
quotidien** — README racine, aide-mémoire commandes par stack,
`docs/` typé Diátaxis à la demande, architecture arc42/C4 allégée,
ADR MADR dans `docs/adr/`, runbooks dans `docs/runbooks/`,
`CHANGELOG.md` Keep a Changelog — et, **sur demande explicite**, le
**profil reprise** numéroté 00 à 19 plus 99 pour la passation.

La documentation décrit le projet réel. Ce skill ne documente ni une
intention, ni une habitude supposée, ni un projet voisin : chaque fait
vient d'une source vérifiable du projet lui-même, ou porte la mention
« à confirmer ».

Honnêteté d'état : un document qui n'existe pas encore se déclare en
attente dans l'index plutôt que d'être simulé ; un contenu générique
non spécialisé pour la stack du projet se déclare générique. Un stub
déclaré vaut mieux qu'un texte de remplissage.

## Entrées

Selon leur disponibilité :

- le code source et son organisation (`apps/`, `docker/`, `docs/`…) ;
- la configuration versionnée (fichiers d'exemple, pipelines,
  orchestration) — jamais les valeurs sensibles ;
- le contexte validé : objectifs, utilisateurs, environnements,
  décisions déjà prises, ADR existants ;
- la documentation existante, y compris périmée, à confronter au
  réel ;
- les conventions et skills de la bibliothèque appliqués au projet ;
- la demande elle-même : cœur léger seul, ou cœur léger + profil
  reprise ; lecteurs visés (soi au quotidien, équipe, client,
  repreneur).

## Instructions

### 1. Cadrer avant d'écrire

- Identifier le projet, ses stacks, ses environnements réels et ses
  lecteurs. Fixer la langue du contenu, celle de l'équipe et du
  client, et la noter dans `docs/README.md`.
- Choisir le périmètre : cœur léger par défaut ; profil reprise
  seulement si la demande est une reprise, une passation ou une
  exigence client explicite. Ne pas imposer le plan numéroté au
  quotidien.
- Si une documentation existe déjà, l'inventorier avant de toucher
  quoi que ce soit : ce qui est exact, ce qui est périmé, ce qui
  manque. Génération non destructive : aucun contenu humain existant
  n'est écrasé sans inventaire et accord sur le périmètre ; proposer
  un diff plutôt qu'écraser.
- Le suivi du travail de documentation vit dans GitHub
  Issues/Projects, comme le reste ; ne pas créer de suivi parallèle
  dans `docs/`.

### 2. Collecter les faits

- Chercher d'abord dans les sources du projet : code, configuration
  versionnée, historique de versions, ADR, aide intégrée des outils
  (`<outil> list`, `--help`) pour les commandes.
- Distinguer trois statuts pour chaque information : **vérifiée**
  (source identifiable), **à confirmer** (plausible, non vérifiée),
  **inconnue** (question ouverte).
- Regrouper les questions ouvertes et les poser ensemble, avec les
  hypothèses possibles et leurs conséquences, plutôt qu'une à une.
- Ne pas demander une information déjà présente dans les sources
  accessibles.

### 3. Écrire le cœur léger, dans cet ordre

1. **README racine** : ce qu'est le projet, démarrage local avec les
   vraies commandes, renvois. Une page, pas plus.
2. **Aide-mémoire commandes** par stack
   (`docs/commands/<stack>.md`), depuis le gabarit
   `templates/documentation/commands/commands-cheatsheet-template.md`
   ou l'exemple rempli de la stack quand il existe : pour chaque
   commande réellement utilisée, quand, prérequis, effet, pièges.
   Vérifier chaque commande (lancée dans le projet ou aide de
   l'outil) ; ne pas supposer de version.
3. **`docs/README.md`** : index de ce qui existe, par type Diátaxis,
   absences volontaires signalées.
4. **Documents typés à la demande** : tutoriel, how-to, référence,
   explication — un dossier ne naît qu'avec son premier document, un
   document a un seul type.
5. **Architecture allégée** si le projet le demande : contexte, vue
   conteneurs C4 en Mermaid, renvoi aux ADR.
6. **ADR** des décisions structurantes déjà prises et vérifiables, au
   format MADR (`templates/documentation/architecture/adr-template.md`),
   dans `docs/adr/NNNN-titre.md` ; ne pas inventer de décision ni
   antidater un choix non consigné — le proposer en statut
   « proposé » si la décision est à prendre.
7. **Runbooks** des procédures d'exploitation réelles, avec les
   vraies commandes du projet dans son dépôt privé.
8. **`CHANGELOG.md`** Keep a Changelog s'il manque, sans inventer
   d'historique : partir de la version courante vérifiable.

### 4. Profil reprise, sur demande

- Partir de `templates/documentation/reprise/README.md` : plan
  numéroté, conditionnalité, correspondance arc42/Diátaxis.
- Ne créer que les chapitres correspondant à la réalité du projet ;
  absence tracée dans l'index, **jamais de renumérotation**.
- Renvoyer par lien vers le cœur léger (aide-mémoire, ADR, runbooks)
  plutôt que dupliquer son contenu dans les chapitres.
- Ordre de production recommandé : 00 et 03 (cadre), 01/02/07
  (accès, dépôt, environnements), chapitres techniques selon la
  stack, exploitation, vie du projet, index en dernier.

### 5. Protéger : ce qui ne s'écrit jamais

- Aucun secret : ni mot de passe, ni clé, ni jeton, ni valeur de
  variable sensible — même en dépôt privé, même « pour dépanner ».
  On documente le nom, le rôle et le canal d'obtention.
- Aucun compte réel ni identifiant personnel ; les comptes de
  démonstration sont décrits par leur rôle et leur mode d'obtention.
- Aucune donnée personnelle ou client en exemple, même « anonymisée »
  à la main ; exemples génériques uniquement dans la bibliothèque.
- En revanche, dans le dépôt privé du projet, les runbooks et
  l'aide-mémoire contiennent les vraies commandes, services et
  environnements : la protection porte sur les secrets, pas sur
  l'utilisabilité.
- Si une source contient un secret, ne pas le recopier, ne pas le
  citer, et le signaler comme exposé selon la policy d'hygiène des
  secrets applicable.

### 6. Mettre à jour une documentation existante

- Confronter chaque document au réel actuel avant de le modifier :
  code, configuration, environnements, commandes.
- Corriger ou retirer ce qui est devenu faux ; ne rien laisser « au
  cas où ». Un placeholder de gabarit ne survit pas à une rédaction
  réelle.
- Dater la vérification des documents d'exploitation ; préserver les
  décisions et raisons déjà consignées — une mise à jour complète
  l'histoire, elle ne la réécrit pas. Un ADR accepté ne se modifie
  pas : supersession par un nouvel ADR.
- Mise à jour dans le même cycle que le code : le changement qui
  périme un fait documenté corrige le document dans la même
  livraison.

### 7. Valider avant de livrer

- Cohérence : un fait, un document d'accueil, des renvois ailleurs ;
  types Diátaxis non mélangés.
- Liens relatifs vérifiés ; diagrammes en Mermaid avec leur source ;
  markdownlint du projet respecté quand il existe.
- Absence de placeholder, de secret, de compte réel et de donnée
  client dans tous les fichiers produits (contrôle par recherche
  textuelle avant livraison).
- « À confirmer » et questions ouvertes listés, sans les noyer dans
  le texte ; stubs déclarés comme tels dans l'index.
- Relecture humaine des documents d'accès, de sécurité et
  d'exploitation avant diffusion, selon la policy human-in-the-loop
  applicable ; `CODEOWNERS` à jour si le projet s'en sert.

## Contraintes

- Ne pas inventer : ni environnement, ni procédure, ni commande, ni
  version, ni choix d'architecture, ni compte de démonstration.
- Ne pas recopier la documentation d'un autre projet, même voisin, ni
  les sources de la bibliothèque telles quelles dans un projet sans
  adaptation vérifiée.
- Ne pas imposer le profil reprise au quotidien, ni renuméroter son
  plan quand il est choisi.
- Ne pas écraser une documentation existante sans inventaire
  préalable et accord sur le périmètre (génération non destructive).
- Ne pas exposer de secret, y compris en le citant pour le signaler.
- Respecter la convention documentation et les policies applicables.

## Résultat attendu

- Un cœur léger utilisable le jour même : README qui démarre
  vraiment, aide-mémoire commandes vérifié par stack, index `docs/`
  honnête, ADR et runbooks là où ils servent, CHANGELOG tenu.
- Si demandé, un profil reprise limité aux chapitres applicables,
  absences tracées, correspondance avec le cœur léger explicite.
- Des documents courts, exacts, sans placeholder, datés quand ils
  décrivent l'exploitation.
- Les informations non vérifiées marquées « à confirmer », les
  questions ouvertes listées, les stubs déclarés.
- Aucun secret, compte réel ni donnée client ; un mode de mise à
  jour explicite : même cycle que le code.
