---
name: ecommerce-admin-operations
description: Opérations d'administration e-commerce (commandes provisoires, édition, abandons, segments, remises, automatisations, stocks fins, expédition, retours, antifraude, recherche, rapports, import-export, permissions, journal)
status: draft
maturity: experimental
---

# E-commerce — opérations d'administration

Ressource dédiée e-commerce, séparée des ressources génériques
préexistantes : elle les référence, elle ne s'y fusionne pas.
Règles de base qui font foi : `conventions/general/ecommerce.md`
(principe « la boutique décide en administration », options
configurables, garde-fous non configurables, compte créé au
checkout, mémo anti-phishing dans chaque e-mail). Ce fichier
couvre les opérations d'administration avancées du socle ;
marketing et canaux : `conventions/ecommerce/marketing-and-channels.md` ;
données personnalisées : `conventions/ecommerce/custom-data.md` ;
marchés et B2B : `conventions/ecommerce/markets-and-b2b.md` ;
modèle d'extensions et catalogue des familles :
`conventions/ecommerce/extensions-model.md` ;
comptabilité du socle : `conventions/ecommerce/accounting-core.md` ;
validation téléphone/adresse/TVA :
`conventions/validation/contact-and-business-validation.md`.
Assemblage : skill `ecommerce-admin-operations`
(`skills/ecommerce/ecommerce-admin-operations/SKILL.md`).

## Commandes provisoires et lien de paiement

- Création en admin pour la vente assistée (téléphone, e-mail,
  SAV, devis) : client identifié ou créé, lignes, remises,
  livraison, total recalculé côté serveur comme au checkout.
- Envoi d'un **lien de paiement sécurisé** à durée de vie limitée,
  à usage unique, révocable ; l'e-mail qui le porte contient le
  **mémo anti-phishing** du client (garde-fou, jamais un e-mail
  sans mémo). Le lien ne contient ni prix ni total décidé par le
  navigateur : le serveur recalcule à l'ouverture et au paiement.
- États propres : brouillon, lien envoyé, payée (devient une
  commande normale photographiée), expirée, annulée. Stock
  réservé seulement selon une règle écrite (à l'envoi ou au
  paiement), jamais bloqué indéfiniment par un brouillon oublié.

## Édition de commande après création

- **Avant transmission au fournisseur** (ou avant préparation en
  stock propre) : édition possible en admin — ajout/retrait
  d'articles, quantités, frais de livraison, remises — avec
  **historique complet** (qui, quand, avant/après, raison) et
  recalcul serveur des totaux, de la TVA et du stock réservé.
- Si le **total change**, e-mail au client avec mémo
  anti-phishing ; différence à payer par lien de paiement,
  trop-perçu remboursé par le moyen d'origine ou en crédit
  boutique selon le choix tracé de la boutique.
- **Après transmission au fournisseur** : plus d'édition directe.
  Annulation (si le fournisseur l'accepte encore) ou **commande
  complémentaire** reliée à l'originale. La photographie des
  lignes d'origine n'est jamais réécrite en silence.

## Checkouts abandonnés

- Liste en admin des checkouts abandonnés (client identifié,
  panier, étape atteinte, montant, date), filtrable et exportable.
- **Relance configurable en admin** : délais, nombre de relances,
  canal (e-mail du socle ; autres canaux seulement via leurs
  extensions), désactivation par segment ou par produit.
- Mémo anti-phishing dans l'e-mail de relance dès qu'un compte
  existe ; **consentement marketing respecté** : pas de relance
  marketing déguisée en transactionnel, désinscription en un
  clic. Rapport d'efficacité (relances envoyées, commandes
  récupérées, désinscriptions) issu des données réelles.
- Purge automatique après une durée écrite (données personnelles
  minimisées), jamais de conservation indéfinie « au cas où ».

## Segments clients dynamiques

- Le **segment** est un objet de plateforme créé en admin :
  critères dynamiques (montant dépensé, nombre de commandes,
  récence, abandon, langue, pays, produits achetés, consentement
  marketing…) évalués en continu, pas une liste figée exportée.
- Réutilisé partout où la boutique cible : **remises, campagnes,
  automatisations, analyses**. Un seul endroit définit le segment ;
  les usages le référencent (source unique de vérité).
- Aperçu du nombre de clients et d'exemples avant activation ;
  un segment vide ou absurde se voit avant l'envoi, pas après.

## Remises enrichies

- Types du socle : code promo, **remise automatique** (sans code),
  **acheter X obtenir Y**, livraison offerte sous conditions,
  remise par **segment client**, par produit/collection/commande.
- **Cumul configurable en admin** par classe de remise (produit,
  commande, livraison) : quelles classes se combinent, lesquelles
  s'excluent ; le calcul serveur applique la règle et l'explique
  au client (remises appliquées visibles au panier).
- Limites : période, nombre total d'utilisations, par client,
  montant minimum, produits éligibles ; **lien partageable et QR
  code** appliquant la remise au checkout (le QR ne porte que
  l'identifiant de la remise, jamais un prix).
- Validation toujours côté serveur ; une remise expirée ou
  épuisée ne s'applique plus, même sur un panier ancien.

## Automatisations (moteur générique)

- Moteur **déclencheur → conditions → actions** dans le socle :
  événements boutique (commande créée/payée/expédiée, stock passé
  sous seuil, checkout abandonné, avis déposé, alerte antifraude),
  planification (horaire, quotidienne, hebdomadaire), conditions
  sur les objets de la plateforme (segment, montant, fournisseur,
  statut), actions (e-mail avec mémo, étiquette/tag, alerte admin,
  mise en attente de transmission fournisseur, requête HTTP signée
  vers un système de la boutique).
- Modèles fournis : stock bas, commande à risque, relance
  d'abandon, résumé quotidien des commandes non expédiées.
- **Garde-fous hors moteur** : les règles non configurables de la
  convention e-commerce (modération des avis, validation des
  produits associés, alerte multi-envois, mémo anti-phishing,
  compte au checkout) ne sont ni créées ni désactivées par une
  automatisation. Une automatisation ne contourne jamais un
  garde-fou, même créée par un administrateur.
- Journal d'exécution de chaque automatisation (déclenchement,
  actions, échecs rejouables), permissions dédiées pour créer et
  activer une automatisation.

## États de stock fins, par fournisseur

- États par variante et par emplacement/fournisseur :
  **disponible, réservé** (checkout ou commande en cours),
  **entrant** (commande fournisseur ou transfert en route, date
  estimée), **indisponible**. Le disponible vendable est calculé,
  jamais saisi à la main en double.
- En dropshipping, l'état vient de la synchronisation fournisseur
  (skill `supplier-dropshipping`) ; rupture fournisseur =
  indisponible, produit non achetable. Stock propre et stock
  fournisseur coexistent sans se mélanger : le mode est porté par
  le produit/variante et visible en admin.
- Mouvements journalisés (entrée, sortie, ajustement, retour,
  casse, réservation, libération) avec auteur et raison ; alerte
  e-mail obligatoire aux administrateurs sous le seuil (garde-fou).

## Modèle d'expédition propre

- En complément des API fournisseurs : **zones d'expédition**
  (groupes de pays/régions), **profils d'expédition** par produit
  ou par fournisseur/zone, tarifs forfaitaires, gratuits sous
  conditions, ou calculés (transporteur ou extension) ; délais de
  transit affichés au checkout.
- **Le choix de la livraison proposé au client est configurable
  en admin** : modes affichés, ordre, mode par défaut, modes
  masqués selon zone, poids ou montant. Jamais un mode annoncé
  que ni la boutique ni le fournisseur ne peut réellement assurer
  (domicile, point relais : ce qui est déclaré, pas supposé).
- Repli forfaitaire écrit pour les fournisseurs sans API ;
  combinaison des frais en multi-envois selon la règle de
  livraison gratuite active (convention e-commerce), alerte
  multi-envois obligatoire avant paiement.

## Retours en libre-service

- Demande de retour depuis le compte client, **règles
  d'éligibilité définies en admin** (délai, état du produit,
  catégories exclues seulement si la loi le permet), échanges
  (variante ou produit) proposés selon les règles de la boutique.
- **Crédit boutique activable en admin** comme moyen de
  remboursement ; le **remboursement par le moyen de paiement
  d'origine reste toujours possible** (garde-fou : le crédit
  boutique ne s'impose jamais contre le droit du client).
- Suivi complet : demande, validation, réception, contrôle,
  remise en stock décidée explicitement, remboursement ou crédit,
  avoir relié à la facture d'origine ; e-mails avec mémo à
  chaque étape qui concerne le client.

## Antifraude, litiges et fiabilité fournisseur

- **Score de risque avant transmission au fournisseur** (signaux
  du prestataire de paiement, vélocité, incohérences
  adresse/paiement, historique client) : au-delà d'un seuil
  configurable en admin, la commande est **mise en attente**
  configurable (vérification manuelle) avant transmission ou
  expédition ; la décision et sa raison sont journalisées.
- **Litiges de paiement** (rétrofacturations, demandes
  d'information) suivis en admin : pièces à fournir, délais du
  prestataire surveillés, issue tracée, reliés à la commande.
- **Notation de fiabilité des fournisseurs** : quand une alerte
  est levée (fraude suspectée sur une commande transmise, retard,
  rupture annoncée disponible, colis perdu, retour anormal,
  litige), le fournisseur concerné reçoit une **mauvaise note**
  dans l'admin. Score de fiabilité visible sur la fiche
  fournisseur et dans les listes, calculé depuis les événements
  réels journalisés (alertes, délais tenus, ruptures, litiges,
  retours), avec le détail des événements qui le composent —
  jamais une note opaque ni saisie à la main sans trace. La
  boutique voit ainsi ses fournisseurs fiables et non fiables et
  décide (suspendre un produit, changer de fournisseur) ; le
  score informe, il ne bloque pas tout seul sans règle écrite
  en admin. Détail d'intégration : skill
  `supplier-dropshipping`.

## Pilotage de la recherche

- Admin de la recherche vitrine : **recherches les plus
  fréquentes**, **recherches sans résultat** (avec les termes
  exacts, pour corriger catalogue et synonymes), ventes
  attribuées à la recherche.
- **Boosts définis en admin** : produits mis en avant pour un
  terme donné, synonymes et corrections de frappe gérés en admin ;
  aperçu des résultats par terme avant publication du réglage.
- Le pilotage ne casse pas la pertinence : le plus pertinent
  reste mis en avant (convention e-commerce), le boost est un
  réglage tracé de la boutique, pas un tri caché.

## Rapports personnalisables et attribution

- **Rapports fixes** du socle (ventes, panier moyen, conversion,
  retours, ruptures, tunnel) plus **explorations
  personnalisables** : métriques, dimensions, filtres, périodes
  comparées, cohortes simples, sauvegarde et **export** (CSV).
- **Attribution dernier clic** (non direct) des ventes aux
  canaux et campagnes, définitions écrites et stables : les
  chiffres admin viennent des commandes réelles, la mesure
  d'audience consentie est réconciliée, pas confondue.
- Aucun rapport ne présente une estimation comme un fait ;
  période et définitions affichées avec chaque chiffre.

## Import-export CSV et actions en masse

- **Dès la première version** : import/export CSV des produits
  (variantes, prix, stocks, attributs), clients, commandes,
  remises ; amorçage d'un catalogue fournisseur sans saisie
  manuelle ligne par ligne.
- Import avec **aperçu avant application** (créations, mises à
  jour, lignes rejetées) et **rapport d'erreurs** ligne par ligne
  téléchargeable ; aucun import ne publie ni n'écrase en silence.
- **Actions en masse** sur les listes admin (produits, commandes,
  clients, remises) : étiquettes, statuts, archivage, export de
  la sélection, vues sauvegardées et filtres persistants ;
  confirmation et journal pour les actions sensibles.

## Permissions fines

- Départ : **admin** (administration globale, accès complet) et
  **manager** (accès métier limité), comme la convention
  admin/manager référencée. Au-delà, **rôles personnalisés par
  domaine et par action** : commandes, produits, stocks,
  fournisseurs, clients, remises, marketing, contenus, finances,
  rapports, paramètres, automatisations, extensions — lecture,
  création, modification, suppression, actions sensibles
  (remboursement, export de données clients, activation
  d'extension) distinguées.
- Menus filtrés par permission **et** contrôle serveur sur chaque
  route et action ; permissions d'extensions séparées (une
  extension n'hérite pas de tous les droits).
- 2FA obligatoire pour les administrateurs (garde-fou) ; comptes
  nominatifs, jamais de compte partagé.

## Journal d'activité admin e-commerce

- **Journal visible et filtrable** de qui a modifié quoi dans
  l'administration e-commerce : produits et prix, stocks,
  commandes et éditions, remises, fournisseurs et
  synchronisations, réglages, automatisations, extensions,
  remboursements, exports.
- **Non modifiable** depuis l'admin (ajout seulement), horodaté,
  auteur et avant/après pour les changements sensibles ; durée de
  conservation écrite. Le journal d'audit générique de la
  bibliothèque est référencé, pas recopié ; ce journal-ci est la
  vue métier e-commerce.

## Critères de validation

- Commande provisoire payée par lien : e-mail avec mémo, total
  recalculé serveur, lien expiré/réutilisé refusé.
- Édition avant transmission tracée et notifiée si le total
  change ; après transmission, édition directe impossible,
  annulation ou commande complémentaire seulement.
- Abandon relancé seulement avec consentement, mémo présent,
  rapport d'efficacité cohérent avec les commandes réelles.
- Segment dynamique : un client qui entre/sort des critères
  change d'appartenance sans action manuelle ; remise par segment
  et cumul de classes testés côté serveur.
- Automatisation modèle exécutée et journalisée ; aucune
  automatisation ne désactive un garde-fou.
- États de stock fins cohérents en stock propre et fournisseur ;
  alerte de risque met la commande en attente avant transmission
  et la mauvaise note fournisseur apparaît avec son événement.
- Retour libre-service : règles admin appliquées, crédit boutique
  seulement si activé, remboursement moyen d'origine toujours
  proposé.
- Import CSV : aperçu et rapport d'erreurs avant application,
  aucun écrasement silencieux ; rôle personnalisé limité vérifié
  côté serveur, journal d'activité complet et non modifiable.
