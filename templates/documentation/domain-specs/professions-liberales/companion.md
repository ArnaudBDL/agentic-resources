# Companion — Professions libérales à clientèle à forte valeur

Statut : draft / experimental, exemples génériques, aucun
projet réel. S'applique pendant le cadrage (BOOTSTRAP),
en complément des conventions — jamais à leur place.
Les transverses RBAC et RGPD/sécurité vivent en
conventions/policies, pas en companions.

Périmètre : cabinets dont un seul client vaut plusieurs
milliers d'euros (conseil en gestion de patrimoine,
avocats, architectes, experts-comptables,
commissaires-priseurs). Objectif du produit : un système
d'acquisition et de qualification, pas un site vitrine.
Les types de sites existants (vitrine, e-commerce —
voir `../e-commerce.md`) restent une couche
complémentaire référencée, jamais mélangée à ce socle.

## Frontières

- Dans le périmètre : présence haut de gamme, pages
  d'expertise orientées problèmes clients (sans jargon
  métier), qualification des demandes, rendez-vous,
  espace client confidentiel, référencement local
  (fiche d'établissement, pages ville + expertise).
- Hors périmètre : rédaction juridique, fiscale ou
  réglementaire ; logiciels métier existants du cabinet ;
  conseil professionnel lui-même.
- Le contenu métier est fourni et validé par le cabinet ;
  l'agent ne rédige pas de contenu réglementé.

## Déontologie et publicité — à vérifier par profession

- Avant toute promesse commerciale ou fonctionnalité
  d'acquisition, vérifier les règles ordinales /
  déontologiques de la profession concernée (publicité,
  démarchage, mentions obligatoires, honoraires).
- Chaque companion de profession (`cgp/`, `avocats/`,
  `architectes/`, `experts-comptables/`,
  `commissaires-priseurs/`) porte ses points de vigilance ;
  aucun n'est une source juridique : en cas de doute,
  question au cabinet et à son instance, tracée au profil.
- Aucune promesse de résultat (rendement, issue d'un
  dossier, prix de vente) dans les textes générés.

## Confidentialité

- Les pièces et échanges client sont confidentiels par
  défaut : accès nominatif, chiffrement, journalisation.
  Détail qui fait foi, non recopié ici :
  `conventions/general/security.md`,
  `conventions/identity/authentication.md` et les règles
  données personnelles (minimisation, chiffrement au
  repos des données relues, index aveugle pour la
  recherche par email).
- Secret professionnel : ne jamais exposer l'existence
  d'un dossier à un tiers, y compris via les messages
  d'erreur, les notifications ou les statistiques.

## Qualification

- Le socle transverse d'acquisition/qualification vit
  dans `acquisition-qualification.md` (formulaire,
  anti-curieux, rendez-vous, rappels, relances, mesure,
  consentement) ; les modules optionnels dans
  `modules/`.
- Principe : filtrer les curieux sans décourager les
  demandes sérieuses ; chaque champ demandé doit servir
  une décision du cabinet.

## Questions d'initialisation propres au domaine

À poser si le brief est muet, en plus des questions d'initialisation canoniques de `BOOTSTRAP.md`
de BOOTSTRAP (référencées, non recopiées) ; réponses tracées
dans le profil du projet.

- Profession et instance ordinale / de tutelle ?
- Clientèle visée, zone géographique, langues ?
- Canal d'acquisition principal attendu ?
- Logiciels métier déjà en place à ne pas remplacer ?
- Qui valide le contenu réglementé côté cabinet ?
