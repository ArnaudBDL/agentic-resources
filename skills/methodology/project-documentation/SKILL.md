---
name: project-documentation
description: génère et met à jour la documentation technique numérotée d'un projet, chapitre par chapitre, depuis le code et le contexte validé, sans inventer ni exposer de secret. utiliser pour documenter un projet nouveau, reprendre un projet existant ou resynchroniser une documentation périmée.
---

# Project Documentation

## Objectif

Produire et maintenir la documentation technique d'un projet selon le
plan numéroté canonique 00 à 19 plus 99 défini par la convention
`documentation-convention`, à partir du gabarit
`project-documentation-template`.

La documentation décrit le projet réel. Ce skill ne documente ni une
intention, ni une habitude supposée, ni un projet voisin : chaque fait
vient d'une source vérifiable du projet lui-même.

## Entrées

Selon leur disponibilité :

- le code source et son organisation ;
- la configuration versionnée (fichiers d'exemple, définitions de
  pipeline, orchestration) — jamais les valeurs sensibles ;
- le contexte validé : objectifs, utilisateurs, environnements,
  décisions déjà prises ;
- la documentation existante, y compris périmée, à confronter au réel ;
- les conventions et skills de la bibliothèque appliqués au projet.

## Instructions

### 1. Cadrer avant d'écrire

- Identifier le projet, sa stack, ses environnements réels et ses
  lecteurs.
- Choisir les chapitres applicables selon la conditionnalité de la
  convention : un chapitre sans objet (pas de frontend, pas de
  conteneurs…) n'est pas créé, et son absence est tracée dans l'index.
- Ne jamais renuméroter : les numéros du plan gardent leur sens d'un
  projet à l'autre.
- Fixer la langue du contenu, celle de l'équipe et du client, et la
  noter dans l'index.
- Si une documentation existe déjà, l'inventorier chapitre par chapitre
  avant de toucher quoi que ce soit : ce qui est exact, ce qui est
  périmé, ce qui manque.

### 2. Collecter les faits, chapitre par chapitre

- Pour chaque chapitre, chercher d'abord dans les sources du projet :
  code, configuration versionnée, historique de versions, décisions
  consignées.
- Distinguer trois statuts pour chaque information : **vérifiée**
  (source citée en interne), **à confirmer** (plausible mais non
  vérifiée), **inconnue** (question ouverte).
- Regrouper les questions ouvertes et les poser ensemble, avec les
  hypothèses possibles et leurs conséquences, plutôt qu'une à une.
- Ne pas demander une information déjà présente dans les sources
  accessibles.

### 3. Rédiger dans l'ossature du gabarit

- Partir du gabarit du chapitre : titre numéroté, objet, sections,
  bonnes pratiques, références.
- Remplacer chaque placeholder par un fait vérifié ou le retirer ; aucun
  placeholder ni question guide ne survit à la rédaction livrée.
- Marquer « à confirmer » toute information non vérifiée, avec la
  question associée ; ne jamais la présenter comme un fait.
- Écrire court et exact : retirer une section sans contenu réel plutôt
  que la remplir de généralités.
- Renvoyer par lien relatif vers les autres chapitres et vers les
  ressources de la bibliothèque (conteneurs, reverse proxy, déploiement,
  CI/CD) plutôt que recopier leur méthode : le chapitre documente les
  choix du projet.
- Tenir le glossaire (chapitre 19) à jour dès qu'un terme nouveau
  apparaît.

### 4. Protéger : ce qui ne s'écrit jamais

- Aucun secret : ni mot de passe, ni clé, ni jeton, ni valeur de
  variable sensible. On documente le nom, le rôle et le canal de
  gestion, selon la policy `secrets-hygiene-policy`.
- Aucun compte réel ni identifiant personnel ; les comptes de
  démonstration sont décrits par leur rôle et leur mode d'obtention.
- Aucune adresse interne sensible, aucun hôte ou chemin d'exploitation
  copié d'un environnement réel : commandes génériques avec
  placeholders uniquement.
- Aucune donnée personnelle ou client en exemple, même « anonymisée »
  à la main.
- Si une source contient un secret, ne pas le recopier, ne pas le
  citer, et le signaler comme exposé selon la policy.

### 5. Ordre de production recommandé

1. Chapitres 00 (introduction) et 03 (architecture) : le cadre.
2. Chapitres 01, 02, 07 : accès, dépôt, environnements.
3. Chapitres techniques selon la stack : 04, 05, 06, 08, 09, 10, 11.
4. Chapitres d'exploitation : 12, 13, 14, 15, 16.
5. Chapitres de vie du projet : 17, 18, 19, 99.
6. Index (`README.md` du dossier) : chapitres présents, absences
   motivées, langue, mode de mise à jour.

Chaque chapitre peut être livré et relu séparément ; ne pas attendre
l'ensemble pour montrer les premiers.

### 6. Mettre à jour une documentation existante

- Confronter chaque chapitre au réel actuel avant de le modifier :
  code, configuration, environnements.
- Corriger ou retirer ce qui est devenu faux ; ne rien laisser « au cas
  où ».
- Dater la vérification des chapitres sensibles (accès, environnements,
  exploitation) et noter les jalons dans l'annexe 99.
- Préserver les décisions et raisons déjà consignées : une mise à jour
  ne réécrit pas l'histoire, elle la complète.

### 7. Valider avant de livrer

- Relire l'ensemble pour la cohérence : un fait, un chapitre d'accueil,
  des renvois ailleurs.
- Vérifier l'absence de placeholder, de secret, de compte réel et
  d'adresse sensible dans tous les fichiers produits.
- Lister les « à confirmer » et les questions ouvertes restantes, sans
  les noyer dans le texte.
- Faire relire par un humain les chapitres d'accès, de sécurité et
  d'exploitation avant diffusion, selon la policy
  `human-in-the-loop-policy`.

## Contraintes

- Ne pas inventer : ni environnement, ni procédure, ni choix
  d'architecture, ni compte de démonstration.
- Ne pas recopier la documentation d'un autre projet, même voisin.
- Ne pas renuméroter le plan ni créer de numérotation parallèle.
- Ne pas exposer de secret, y compris en le citant pour le signaler.
- Ne pas écraser une documentation existante sans inventaire préalable
  et accord sur le périmètre de la reprise.
- Respecter la convention `documentation-convention` et les policies
  applicables.

## Résultat attendu

- Une documentation numérotée conforme au plan, limitée aux chapitres
  applicables, absences tracées dans l'index.
- Des chapitres courts, exacts, sans placeholder, avec bonnes pratiques
  et références.
- Les informations non vérifiées marquées « à confirmer » et les
  questions ouvertes listées.
- Aucun secret, compte réel ni adresse interne sensible.
- Un mode de mise à jour explicite : même cycle que le code.
