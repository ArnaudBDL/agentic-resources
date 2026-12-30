# Exigences non fonctionnelles

> Gabarit à copier dans `docs/requirements/` du projet créé.
> Remplacer les exemples et seuils, supprimer cette note.

## Conventions

- Chaque exigence a un identifiant `NFR-01`, `NFR-02`…, une
  mesure ou un moyen de vérification, et un niveau de priorité.
- Les seuils sont fixés au cadrage, proportionnés au risque et
  à la taille du projet ; les valeurs ci-dessous sont des
  exemples génériques à arbitrer, pas des défauts imposés.
- Les versions des stacks sont celles choisies à l'interview
  (`<version>`) ; ce document ne les fige pas.
- Une exigence sans moyen de vérification est reformulée ou
  retirée.

## Performance

- **NFR-01** (exemple) : les pages principales s'affichent en
  moins de <seuil> sur une connexion ordinaire, mesuré sur
  l'environnement de préproduction.
- **NFR-02** : les listes longues sont paginées ou chargées
  progressivement ; aucune requête ne charge un ensemble non borné.

## Sécurité

- **NFR-03** : niveau ASVS retenu au cadrage : <1/2/3>, et
  référentiel NIST si retenu : <lequel>. La relecture sécurité
  vérifie ce niveau, pas un autre.
- **NFR-04** : aucun secret dans le dépôt ; `.env.example` à clés
  vides ; scan de secrets avant commit et en CI du projet.
- **NFR-05** : authentification conforme aux règles de l'entité
  User : login e-mail unique, mots de passe hachés selon la
  recommandation de la stack, mémo anti-phishing retranscrit
  dans les e-mails, genre optionnel selon l'application.
- **NFR-06** : autorisations vérifiées côté serveur sur chaque
  ressource ; journalisation sans secret ni donnée sensible.

## Accessibilité et interface

- **NFR-07** : navigation au clavier complète sur les parcours
  du jalon, focus visible, libellés associés aux champs.
- **NFR-08** : contrastes conformes au niveau visé au cadrage
  (<niveau>), textes redimensionnables sans perte de contenu.
- **NFR-09** : layouts (header, top bar, sidebar, footer,
  breadcrumb, drawer, loader) et composants partagés (modal,
  toast, alerte, accordéon, carousel) cohérents sur toutes les
  pages ; SCSS par défaut, sauf décision d'interview pour un
  petit site statique.

## Fiabilité et données

- **NFR-10** : sauvegarde des données avant toute migration en
  environnement partagé ; restauration testée au moins une fois
  avant la première publication.
- **NFR-11** : les erreurs inattendues affichent un message
  générique à l'utilisateur et sont journalisées côté serveur.
- **NFR-12** : disponibilité visée : <objectif proportionné>,
  sans promettre ce que l'hébergement choisi ne permet pas.

## Compatibilité

- **NFR-13** : navigateurs et tailles d'écran ciblés : <liste
  arbitrée au cadrage> ; les layouts s'adaptent sans contenu
  masqué sur mobile.
- **NFR-14** : fonctionnement dégradé sans JavaScript pour les
  pages publiques, si le cadrage le retient.

## Maintenabilité et livraison

- **NFR-15** : architecture imposée respectée, une responsabilité
  par fichier/composant, composants autonomes ; écarts consignés
  en ADR (MADR).
- **NFR-16** : GitFlow feature → `dev` → `main`, Conventional
  Commits/Comments, SemVer + changelog, portes qualité
  franchies avant fusion et publication, feu vert humain avant
  déploiement.
- **NFR-17** : documentation légère à jour : aide-mémoire des
  commandes, exigences, ADR ; un nouvel arrivant démarre le
  projet en suivant `docs/` seul.

## Conformité et données personnelles

- **NFR-18** : données personnelles minimales, finalité écrite,
  durée de conservation arbitrée ; les champs optionnels (genre
  compris) ne conditionnent jamais l'inscription.
- **NFR-19** : export et suppression des données d'un utilisateur
  possibles si le cadrage l'exige, tracés et confirmés.

## Revue

À chaque jalon : relire ces exigences, ajuster les seuils par
décision écrite, marquer les exigences abandonnées avec leur
raison plutôt que les effacer en silence.
