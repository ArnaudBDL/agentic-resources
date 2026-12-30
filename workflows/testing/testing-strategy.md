---
name: testing-strategy
status: draft
maturity: experimental
---

# Stratégie de tests

> Statut : draft / experimental — workflow non testé en conditions réelles.

## Objectif

Définir, dès le cadrage d'un projet créé, quels tests écrire, à
quel niveau, avec quels outils, et quels seuils conditionnent la
fusion dans `dev` puis la publication vers `main`. La stratégie
est proportionnée au risque : un petit site statique et une
application avec comptes utilisateurs n'ont pas les mêmes besoins.

## Quand l'appliquer

- À l'initialisation du projet : choix des niveaux et des outils.
- À chaque fonctionnalité : décider des tests avant ou pendant
  l'implémentation, jamais après coup en rattrapage systématique.
- À chaque bug corrigé : un test de non-régression qui échoue
  avant la correction et passe après.

## Niveaux de tests

### Tests unitaires

- Ciblent la logique métier isolée : règles, calculs, validations,
  transformations. Rapides, sans base de données ni réseau.
- Un test par comportement, nom explicite (« refuse un login
  qui n'est pas une adresse e-mail »).
- Les composants partagés (toast, alerte, modal, accordéon) et
  les layouts se testent sur leur contrat d'affichage, pas sur
  leurs détails internes.

### Tests d'intégration

- Vérifient l'assemblage : routes nommées, accès données,
  authentification, envoi d'e-mails (avec le mémo anti-phishing
  retranscrit), autorisations côté serveur.
- Base de test jetable, données génériques, aucun secret réel :
  `.env.example` à clés vides, valeurs de test dédiées.

### Tests de bout en bout

- Réservés aux parcours critiques : inscription légère,
  connexion, parcours métier principal, paiement s'il existe.
- Peu nombreux, stables, lancés sur un environnement proche de
  la production ; un échec intermittent est traité comme un bug
  du test ou du produit, jamais ignoré durablement.

### Vérifications complémentaires

- Lint et formatage selon les conventions de la stack.
- Analyse statique quand la stack la propose.
- Vérification d'accessibilité de base sur les layouts et
  composants partagés (focus, libellés, contrastes).
- Scan de secrets avant commit et en CI du projet créé.
- **Vérification de checklist** avant publication (et en fin
  d'initialisation) : agent checklist-verifier
  (`agents/review/checklist-verifier.md`) contre les checklists de
  la bibliothèque — SEO/GEO (title/description uniques, image de
  partage, JSON-LD valide, sitemap, consentement), icônes
  installées, CI présente, docker rempli, fixtures, admin,
  navigation mobile, config/routes, code aéré, SOLID/DRY/SCSS,
  aucun message technique public, aucun secret. Rapport bloquant /
  non bloquant, corrections proposées, rien modifié sans feu vert.
  Un bloquant ouvert empêche la publication vers `main`.

## Choix des outils

- Les outils sont ceux de la stack choisie à l'interview, aux
  versions retenues alors (`<version>`, jamais figées ici).
- Un seul lanceur de tests par application quand c'est possible ;
  les commandes exactes vivent dans l'aide-mémoire des commandes
  du projet (`docs/`), pas dans ce workflow.
- Pas d'outil ajouté « au cas où » : chaque niveau activé doit
  avoir au moins un test réel dès la première fonctionnalité.

## Seuils et portes qualité

- Fusion dans `dev` : tests unitaires et d'intégration verts,
  lint propre, aucun test désactivé sans issue de suivi.
- Publication `dev` → `main` : suite complète verte, y compris
  bout en bout, sur l'environnement de préproduction s'il existe.
- La couverture est un indicateur, pas un objectif : on vise la
  couverture des comportements critiques, on ne teste pas pour
  faire monter un pourcentage. Un seuil plancher peut être fixé
  au cadrage pour éviter les régressions silencieuses.
- Ces seuils s'articulent avec la policy des portes qualité
  (`quality-gates-policy`) ; en cas de conflit, la policy prime
  et l'écart est documenté.

## Données de test

- Données génériques et fabriquées, jamais de données réelles
  copiées depuis la production.
- Fabriques ou fixtures versionnées avec le code, réinitialisées
  entre les tests qui écrivent.
- Utilisateur de test type : login e-mail unique, mémo
  anti-phishing renseigné, genre laissé vide sauf test dédié.

## Déroulé type pour une fonctionnalité

1. Relire les critères d'acceptation de l'issue GitHub.
2. Identifier les comportements à tester et leur niveau.
3. Écrire les tests unitaires de la logique nouvelle.
4. Ajouter les tests d'intégration des contrats touchés.
5. Ajouter ou ajuster un test de bout en bout si un parcours
   critique change.
6. Lancer la suite concernée, puis la suite complète avant PR.
7. Mentionner dans la PR les tests ajoutés et ceux non écrits,
   avec la raison.

## Limites

- Ce workflow ne crée ni CI ni script dans le dépôt de ressources ;
  il décrit ce que le projet créé met en place chez lui.
- Il ne remplace ni la relecture humaine ni la relecture sécurité.
- Un niveau de test sans test réel est déclaré absent, pas
  « prévu » : l'honnêteté prime sur l'affichage.
