# Gabarits d'exigences

> Statut : draft / experimental — gabarits non testés en conditions réelles.
> Famille : `templates`. Ressource : `requirements-templates-template`.

## Usage

Ces gabarits servent à écrire les exigences d'un projet créé,
après l'interview de cadrage et avant le découpage en issues
GitHub par l'agent planner. Ils vivent dans le projet, sous
`docs/requirements/` (racine imposée : `.git`, `.ai`, `apps`,
`docker`, `docs`), et sont versionnés avec le code.

Trois gabarits complémentaires :

- `user-stories.md` — les récits utilisateurs, par capacité métier.
- `acceptance-criteria.md` — les critères d'acceptation
  vérifiables, rattachés aux récits et aux issues.
- `non-functional-requirements.md` — les exigences non
  fonctionnelles : performance, sécurité, accessibilité, etc.

## Quand les utiliser

- Au cadrage initial, pour transformer l'interview en exigences
  écrites et arbitrables.
- Avant chaque jalon, pour préciser les récits du jalon suivant.
- Quand une question métier revient en relecture : la réponse
  monte dans ces documents, pas seulement dans la PR.

## Principes de rédaction

- Une exigence décrit un comportement observable ou une qualité
  mesurable, jamais une solution technique déguisée. Les choix
  techniques relèvent des ADR (MADR).
- Chaque exigence a un identifiant stable (`US-01`, `AC-01`,
  `NFR-01`) cité par les issues, les tests et les PR.
- Les architectures imposées de la bibliothèque ne se
  rediscutent pas dans les exigences ; l'interview choisit
  versions (`<version>`) et options, consignées ailleurs.
- Exemples génériques uniquement : aucune donnée réelle, aucun
  secret, aucun nom de projet ou de personne tiers.
- Ce qui est hors périmètre est écrit aussi explicitement que
  ce qui est dedans.
- Une exigence non vérifiable est reformulée ou supprimée :
  « rapide », « simple », « sécurisé » seuls ne sont pas des
  exigences.

## Règles transverses à rappeler dans les exigences

Quand le projet a des comptes utilisateurs, les exigences
reprennent sans les réinventer :

- login = adresse e-mail unique, quelle que soit la stack ;
- mémo anti-phishing : champ texte de l'entité User, terme connu
  du seul utilisateur, retranscrit dans les e-mails de
  l'application (emplacement début/fin configurable), renseigné
  dans l'espace profil, barre d'alerte tant qu'il est vide,
  inscription légère ;
- genre optionnel selon l'application (femme, homme,
  non-binaire, autre, je préfère ne pas répondre).

Côté interface : layouts (header, top bar, sidebar, footer,
breadcrumb, drawer, loader) distincts des composants partagés
(modal, toast, alerte, accordéon, carousel) ; SCSS par défaut,
la question ne se posant qu'à l'interview pour les petits sites
statiques.

## Déroulé

1. Copier les trois gabarits dans `docs/requirements/` du projet.
2. Remplir les récits par capacité métier, dans l'ordre de valeur.
3. Écrire les critères d'acceptation de chaque récit du premier
   jalon ; les suivants peuvent rester à l'état d'ébauche datée.
4. Fixer les exigences non fonctionnelles proportionnées au
   risque, y compris le niveau ASVS/NIST retenu selon le projet.
5. Faire relire et arbitrer par l'humain ; les questions ouvertes
   deviennent des issues `question`, pas des hypothèses.
6. Découper en issues GitHub (agent planner) en citant les
   identifiants d'exigences.

## Évolution

- Une exigence modifiée garde son identifiant ; l'historique Git
  raconte le changement, le journal de décision du projet note
  le pourquoi si l'arbitrage est important.
- Une exigence abandonnée est marquée comme telle, pas effacée
  en silence si des issues ou des tests la citent.
- Les critères d'acceptation cochés en PR renvoient à leurs
  identifiants ; la relecture vérifie la couverture.

## Limites

- Ces gabarits cadrent l'écriture, ils ne remplacent ni
  l'interview de cadrage ni l'arbitrage humain.
- Un très petit projet peut tenir en un seul fichier fusionné si
  le cadrage le décide ; les identifiants restent alors requis.
