---
name: supplier-dropshipping
description: >
  Intégrer des fournisseurs e-commerce et le dropshipping par API,
  quelle que soit la stack : fiches fournisseurs, import catalogue,
  synchronisation stock et prix, modes/frais/délais de livraison
  récupérés de l'API fournisseur au moment de l'achat, alerte
  obligatoire en cas d'envois multiples, deux règles configurables de
  livraison gratuite en multi-fournisseurs, transmission des commandes
  et suivi des colis. À utiliser dès qu'une boutique vend des produits
  fournis ou expédiés par des tiers. / Integrate e-commerce suppliers
  and API dropshipping on any stack: supplier records, catalogue
  import, stock and price synchronisation, delivery modes/fees/lead
  times fetched from the supplier API at purchase time, mandatory
  multi-shipment warning, two configurable free-delivery rules with
  several suppliers, order forwarding and parcel tracking.
---

# Fournisseurs et dropshipping par API

Statut : draft / experimental. Règles qui font foi :
`conventions/general/ecommerce.md` (fournisseurs, livraison, garde-fous)
— non recopiées ici. Ce skill dit comment brancher un fournisseur ;
le dropshipping reste un **mode fournisseur**, pas une architecture à
part : la boutique reste responsable de la vente, du prix, du SAV et
des retours vis-à-vis du client.

## Entrées

- Fournisseurs retenus et, pour chacun : API disponible ou non,
  documentation, environnements de test, conditions (délais, coûts,
  seuils), modes de livraison déclarés — domicile, point relais ou
  autre : ce que le fournisseur propose réellement, jamais supposé.
- Mode de fourniture par produit/variante (stock propre, dropshipping,
  mixte), visible en admin.

## Fiche fournisseur et correspondance

- Identité, contacts, conditions, délais annoncés, coûts d'achat, frais
  et seuils de livraison, produits fournis, correspondance SKU interne
  / référence fournisseur.
- Clés API dans `.env`, jamais commitées, clés vides dans `.env.dist` ;
  identifiants test et production séparés quand le fournisseur le permet.

## Synchronisations (API fournisseur)

- **Import du catalogue** sans doublons, correspondance par référence ;
  aucun produit importé publié sans relecture (titres, images, délais,
  conformité).
- **Stock et prix synchronisés** : fréquence écrite, journal des écarts,
  échec signalé et rejouable, jamais de prix public écrasé en silence
  hors règles ; rupture fournisseur = produit non achetable.
- **Webhooks entrants** vérifiés (signature, idempotence, rejeu sans
  double effet) ; tâches différées et réessais selon le socle back
  (`backend-services-convention`).

## Livraison au moment de l'achat

- Chaque fournisseur déclare ses modes de livraison ; l'application
  **interroge l'API du fournisseur** pour récupérer **modes, frais et
  délais**, proposés automatiquement au checkout. La livraison à
  domicile ou en point relais dépend donc de ce que chaque fournisseur
  propose via son API — l'interface n'annonce jamais un mode que le
  fournisseur n'a pas déclaré.
- Panier multi-fournisseurs = plusieurs envois possibles : regrouper
  les lignes par envoi (fournisseur, mode, frais, délai) avant paiement.
- **Alerte utilisateur obligatoire** quand un même panier donne lieu à
  **plusieurs modes/envois de livraison** : l'utilisateur est prévenu
  avant de payer, envois et frais détaillés par envoi. Garde-fou : pas
  de réglage pour la désactiver.
- **Livraison gratuite en multi-envois** : l'annonce « livraison
  gratuite dès X » ne vaut pas telle quelle. Deux règles, **toutes deux
  configurables en admin** : **seuil de gratuité par envoi/fournisseur**,
  ou **la boutique absorbe** les frais au-delà du seuil global. Le texte
  affiché (top bar, footer, panier, checkout) correspond à la règle
  active ; le calcul est côté serveur, comme tous les totaux.

## Commandes et suivi

- **Transmission des commandes** au fournisseur selon son API, par
  envoi ; état de transmission visible en admin, échec signalé et
  rejouable, jamais de commande payée perdue en silence.
- **Suivi des colis** remonté au client (compte et e-mails, mémo
  anti-phishing dans chaque e-mail) par envoi quand il y en a plusieurs.
- Retours : procédure de la boutique d'abord (elle est responsable
  vis-à-vis du client), articulation avec le fournisseur écrite par
  fournisseur, jamais improvisée au cas par cas.

## Administration

- Fournisseurs : fiches, produits rattachés, conditions, synchronisations
  et journaux d'écarts, commandes transmises et suivis — dans l'espace
  admin/manager unique de la boutique, menus filtrés par permission.
- **E-mail obligatoire aux administrateurs** quand un stock passe sous
  le seuil défini en admin (garde-fou de la convention), stock propre
  comme stock fournisseur synchronisé.

## États de stock fins et notation de fiabilité

- États par variante et par fournisseur : disponible, réservé,
  entrant, indisponible — synchronisés, jamais saisis en double
  (`conventions/ecommerce/admin-operations.md`).
- **Notation de fiabilité** : chaque alerte levée (fraude
  suspectée, retard, rupture annoncée disponible, colis perdu,
  retour anormal, litige) donne une mauvaise note au fournisseur
  dans l'admin ; score calculé depuis les événements journalisés,
  visible avec leur détail sur la fiche fournisseur. Le score
  informe la boutique, il ne bloque pas tout seul sans règle
  écrite en admin. Extension distincte au catalogue des
  extensions (famille fournisseurs/dropshipping).

## Vérification

- Fournisseur de test : import sans doublon, synchronisation stock/prix
  avec écart journalisé, rupture fournisseur rendant le produit non
  achetable.
- Panier à deux fournisseurs : deux envois détaillés, alerte affichée
  avant paiement, frais par envoi justes ; les deux règles de livraison
  gratuite testées l'une après l'autre, textes affichés conformes.
- Commande transmise, suivi remonté, échec de transmission signalé et
  rejoué sans double envoi.
- Alerte fournisseur simulée : mauvaise note et événement visibles
  sur la fiche fournisseur, score recalculé.
