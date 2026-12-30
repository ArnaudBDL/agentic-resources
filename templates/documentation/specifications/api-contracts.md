# Template — API Contracts (contrats d'interface)

## Objectif

Figer ce que les systèmes s'échangent : opérations, formats, erreurs,
authentification, garanties. Un contrat est une promesse entre un
émetteur et des consommateurs ; il se versionne et se change par le
contrôle de changement, jamais en silence.

## Quand l'utiliser

Après les flux opérationnels, dès qu'une frontière existe : client /
serveur, service / service, système / partenaire. Même une API
« interne » consommée par un seul client mérite un contrat si les deux
côtés évoluent séparément.

## Format canonique

```markdown
# Contrats d'interface — [Nom du système ou de l'API]

- Statut : brouillon | en revue | baseline [identifiant] | remplacée
- Version du contrat : [x.y] — Date : [AAAA-MM-JJ]
- Flux servis : [WF-xx, …]
- Règles métier de référence : [document + version]

## Conventions générales

- Base et versionnement : [préfixe, stratégie de version, dépréciation]
- Authentification : [mécanisme, rôles, expiration]
- Formats : [encodage, dates, identifiants, pagination, tri, filtres]
- Erreurs : [format unique, codes métier stables, messages]
- Idempotence : [opérations concernées, clé, durée de mémorisation]
- Limites : [quotas, taille maximale, délais]

## [MÉTHODE] [/chemin/{paramètre}] — [Titre]

- Sert le flux : [WF-xx]
- Rôle requis : [rôle / permission]
- Requête : [paramètres, corps, champs requis et optionnels, bornes]
- Réponse nominale : [code, corps, champs garantis]
- Erreurs : [code + code métier + condition, pour chaque refus prévu]
- Effets de bord : [notifications, états changés, cités par identifiant]
- Idempotence : [oui/non, clé]
```

Le même squelette s'adapte aux messages asynchrones : remplacer
méthode/chemin par le nom de l'événement, ajouter garanties de
livraison et ordre (voir aussi le contrat de publication
inter-systèmes).

## Exemple générique

`POST /reservations` — Créer une demande de réservation :

- Sert WF-03. Rôle : utilisateur authentifié.
- Requête : `salleId`, `debut`, `fin` (instants ISO 8601 avec fuseau),
  `motif` optionnel (200 caractères max).
- Nominale : `201`, réservation créée avec son statut (`demandée` ou
  `confirmée` selon la salle).
- Erreurs : `409 CRENEAU_OCCUPE` si INV-01 serait violé ;
  `422 HORAIRES_INVALIDES` si fin ≤ début ou créneau passé ;
  `404 SALLE_INTROUVABLE` ; `403 SALLE_NON_RESERVABLE` si la salle est
  désactivée ou réservée à un autre groupe.
- Idempotence : clé fournie par le client, mémorisée 24 h ; un rejeu
  renvoie la réservation créée, sans doublon.

## Critères de qualité

- Chaque opération trace vers un flux ; pas d'endpoint orphelin,
  pas de flux sans moyen d'exécution.
- Les erreurs métier ont des codes stables et distincts des codes
  techniques ; le client peut réagir sans analyser un message libre.
- Les champs garantis sont distingués des champs simplement présents ;
  ce qui n'est pas garanti peut disparaître sans rupture annoncée.
- Authentification et rôle requis sont dits par opération, pas
  seulement en conventions générales.
- Les règles de compatibilité sont écrites : ce qui peut changer sans
  nouvelle version, ce qui exige une dépréciation annoncée.

## Anti-patterns

- Contrat écrit avant les flux : des endpoints qui ne servent aucun
  parcours complet.
- Erreur unique « 400, quelque chose ne va pas » pour tous les refus.
- Champs renvoyés « au cas où », y compris des données que le rôle
  n'a pas à voir.
- Changement de format en production sans version ni annonce.
- Exemples qui contredisent les règles métier (statut inexistant,
  invariant violé dans l'exemple nominal).

## Definition of Ready

- [ ] Conventions générales complètes : auth, erreurs, pagination,
      idempotence, limites, versionnement.
- [ ] Chaque opération : flux servi, rôle, requête, réponse, erreurs
      métier, effets de bord.
- [ ] Codes d'erreur stables, énumérés, testables.
- [ ] Règles de compatibilité et de dépréciation écrites.
- [ ] Aucun champ exposé sans justification par un flux.
