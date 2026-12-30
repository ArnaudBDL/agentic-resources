# Convention e-commerce

## Objectif et déclenchement

Bases complètes pour tout projet e-commerce, quelle que soit la
stack : catalogue, stocks, fournisseurs (dont dropshipping), panier,
checkout, paiement, commandes, facturation, livraison, retours,
comptes clients, e-mails transactionnels, admin, recherche, avis,
SEO produit et catalogues publicitaires, conformité, sécurité,
fraude et métriques. On affinera projet par projet ; ce qui suit est
le socle à poser dès la génération, pas une liste d'options à
découvrir après le lancement.

**Déclenchement** : question d'initialisation « projet e-commerce ? »
si le brief est muet. Si oui, questions de cadrage e-commerce avant
de générer : **stock propre ou dropshipping** (ou mixte),
**fournisseurs et API fournisseur** éventuelles, **prestataire de
paiement**, **livraison** (zones, transporteurs, frais), **TVA et
pays de vente**. Brief complet qui tranche déjà : ne pas reposer,
enchaîner. Réponses tracées dans le profil du projet. Un projet non
e-commerce ne charge pas cette convention ; un projet qui vend sans
l'avoir dit est un cadrage raté à signaler.

Règles transverses qui s'appliquent toujours : login client =
adresse e-mail unique, mémo anti-phishing dans tous les e-mails,
convention SEO/GEO au niveau e-commerce, aucun secret commité,
SOLID/DRY/SCSS, code aéré et commenté simplement.

## Catalogue produits

- **Produit** : nom, slug stable, description courte et longue,
  images dimensionnées et optimisées (voir convention SEO/GEO),
  catégories et étiquettes, marque si pertinent, statut
  (brouillon, publié, archivé), dates de création et de mise à jour.
  Le catalogue vit en **base de données**, jamais en dur dans le
  code ; fixtures de démonstration séparées des vraies données.
- **Variantes** : déclinaisons vendables (taille, couleur, format…)
  portant chacune son SKU, son prix, son stock et son image si elle
  diffère. Le prix et le stock se gèrent au niveau variante dès
  qu'il y a des variantes, pas au niveau produit parent.
- **Prix** : stockés en **centimes** (entiers) ou en décimal exact,
  jamais en flottant ; devise explicite ; prix **TTC affiché** au
  consommateur UE, HT et TVA détaillés au panier et sur la facture ;
  historique des prix conservé quand la réglementation ou le suivi
  l'exige (prix de référence avant promotion).
- **TVA** : taux par produit ou catégorie, règles par pays de vente
  et type de client (particulier/professionnel, autoliquidation si
  applicable) décidées au cadrage ; le calcul est centralisé dans un
  seul service, testé, jamais recalculé différemment à chaque écran.
- **Promotions et codes promo** : remises produit, panier, livraison
  offerte ; codes avec conditions (montant minimum, période, nombre
  d'utilisations, produits concernés), cumul ou non explicite,
  validation **côté serveur** au checkout, jamais seulement dans
  l'interface. Une promotion expirée ne s'applique plus, même si le
  panier est ancien.

## Stocks et inventaire

- **Niveaux de stock** par variante et par entrepôt si
  multi-entrepôts ; stock disponible = stock physique moins
  réservations en cours.
- **Réservations** : le stock est réservé au checkout (durée limitée,
  libérée si le paiement échoue ou expire) pour ne pas vendre deux
  fois la dernière pièce ; la décrémentation définitive suit le
  paiement confirmé, jamais le clic.
- **Alertes** de stock bas configurables, **ruptures** affichées
  honnêtement (produit visible mais non achetable, ou masqué selon
  décision tracée, jamais achetable puis annulé en silence).
- **Mouvements de stock** journalisés (entrée, sortie, ajustement,
  retour, casse) avec auteur et raison : l'inventaire s'explique,
  il ne se devine pas.
- **Multi-entrepôts** si pertinent : affectation de la commande à un
  entrepôt selon des règles écrites (proximité, disponibilité),
  pas au hasard.

## Fournisseurs et dropshipping

- **Fiche fournisseur** : identité, contacts, conditions, délais
  annoncés, coûts d'achat, frais et seuils de livraison, produits
  fournis et correspondance SKU interne / référence fournisseur.
- **API fournisseur**, quand elle existe, intégrée proprement :
  **import du catalogue** (création/mise à jour sans doublons,
  correspondance par référence), **synchronisation stock et prix**
  (fréquence écrite, journal des écarts, échec signalé et rejouable,
  jamais de prix public écrasé en silence hors règles), **envoi des
  commandes** au fournisseur, **suivi des colis** remonté au client,
  **webhooks** entrants vérifiés (signature, idempotence,
  rejeu sans double effet).
- **Clés API fournisseur dans `.env`**, jamais commitées, clés vides
  dans `.env.example` ; identifiants par environnement (test et
  production séparés quand le fournisseur le permet).
- **Dropshipping** = un **mode fournisseur**, pas une architecture à
  part : le fournisseur expédie directement au client, mais la
  boutique reste responsable de la vente, du prix, du SAV et des
  retours vis-à-vis du client. Délais réels affichés avant l'achat,
  marges et coûts de livraison intégrés au prix ou aux frais,
  aucun produit importé sans relecture (titres, images, délais,
  conformité) ; stock et prix synchronisés comme ci-dessus, rupture
  fournisseur = produit non achetable.
- Stock propre et dropshipping peuvent coexister produit par
  produit ; le mode est porté par le produit/variante et visible en
  admin, jamais deviné.

## Panier

- Panier visiteur et panier client connecté, fusion à la connexion ;
  persistance raisonnable (session et/ou base), expiration écrite.
- Quantités modifiables, prix et disponibilité **revérifiés côté
  serveur** à chaque étape décisive ; un prix qui change entre
  l'ajout et le checkout est signalé au client, pas appliqué en
  douce.
- Totaux toujours recalculés côté serveur : sous-total, remises,
  livraison, TVA, total TTC. Le navigateur affiche, le serveur
  décide.
- Abandon de panier : relance par e-mail **seulement avec
  consentement** (voir e-mails transactionnels), jamais de relance
  déguisée en message transactionnel.

## Checkout

- Parcours court, étapes claires (coordonnées, livraison, paiement,
  confirmation), achat **sans compte obligatoire** (invité) avec
  proposition de création de compte après l'achat, sauf décision
  contraire tracée.
- Récapitulatif complet avant paiement : produits, quantités, prix
  TTC, livraison, TVA, total, délai estimé, lien CGV et droit de
  rétractation.
- Validation serveur de tout : adresses, code promo, stock réservé,
  frais de livraison recalculés ; erreurs lisibles, panier conservé
  en cas d'échec de paiement.

## Paiement

- **Prestataire de paiement** choisi au cadrage, intégré via son
  SDK/API officiel, en **mode test** d'abord (cartes de test du
  prestataire, jamais de vraie carte en développement).
- **Jamais de carte stockée** ni transitant par le serveur de la
  boutique : page hébergée ou champs hébergés du prestataire,
  jetons seulement. La boutique ne voit pas le numéro de carte.
- **3D Secure** activé selon les règles du prestataire et de la
  réglementation (authentification forte UE), échecs gérés avec
  message clair et reprise possible.
- **Webhooks de paiement** vérifiés (signature), idempotents : la
  commande passe payée sur confirmation du prestataire, pas sur le
  retour navigateur du client.
- **Remboursements** totaux et partiels depuis l'admin, tracés,
  reliés à la commande et à l'avoir ; **litiges** (chargebacks)
  suivis avec les pièces demandées par le prestataire, délais
  surveillés.
- Clés du prestataire dans `.env`, jamais commitées ; montants en
  centimes et devise explicites dans chaque appel.

## Commandes et statuts

- Commande créée au checkout avec **photographie** des lignes
  (nom, variante, prix, TVA au moment de l'achat) : un changement
  ultérieur du catalogue ne réécrit pas l'histoire.
- **Statuts explicites** et transitions écrites : en attente de
  paiement, payée, en préparation, expédiée, livrée, annulée,
  remboursée, retournée… Chaque transition dit qui la déclenche
  (client, admin, webhook, fournisseur) et ce qu'elle envoie comme
  e-mail.
- Numéro de commande lisible et unique, historique des changements
  de statut journalisé, recherche admin par numéro, client, statut,
  période.

## Facturation et avoirs

- Facture générée à partir de la commande payée : mentions légales
  complètes (vendeur, client, lignes, HT/TVA/TTC par taux, numéro
  séquentiel sans trou, dates), PDF téléchargeable par le client et
  conservé selon les durées légales.
- **Avoirs** pour remboursements et retours, reliés à la facture
  d'origine, numérotation propre ; jamais de facture modifiée après
  émission, on corrige par avoir.
- **Facturation électronique** si applicable au pays et au type de
  client (format et plateforme en vigueur au moment du projet, à
  vérifier, pas à inventer) ; décision tracée au cadrage.

## Livraison, retours et rétractation

- **Zones de livraison** et **frais** par zone, poids, montant ou
  transporteur ; livraison offerte au-delà d'un seuil si décidé ;
  frais affichés tôt (page produit ou panier), pas découverts au
  dernier écran.
- **Transporteurs** intégrés ou manuels selon le projet : étiquettes,
  numéro de suivi remonté au client par e-mail et dans son compte,
  délais estimés honnêtes, points relais si proposés.
- **Retours** : procédure écrite et simple (demande, étiquette,
  réception, contrôle, remboursement), délais de remboursement
  respectés, état du produit retourné et remise en stock décidés
  explicitement.
- **Droit de rétractation UE** : délai et modalités affichés avant
  l'achat et dans les CGV, formulaire type fourni, exceptions
  légales seulement ; le parcours de rétractation ne doit pas être
  plus compliqué que l'achat.

## Comptes clients et adresses

- Compte client = entité User de la bibliothèque : **login e-mail
  unique**, mémo anti-phishing dans le profil et dans tous les
  e-mails, inscription légère, genre optionnel selon l'application.
- **Carnet d'adresses** : adresses de livraison et de facturation
  distinctes, adresse par défaut, validation des formats par pays.
- Espace client : commandes et statuts, factures, retours, adresses,
  préférences de consentement ; aucune donnée d'un client visible
  par un autre, contrôle d'autorisation côté serveur.

## E-mails transactionnels

SMTP configurable sans donnée d'accès dans le projet, transport
simulé pour les tests, **mémo anti-phishing retranscrit dans tous
les e-mails** à l'emplacement configuré, aucun message technique
public. Parcours couverts :

- Confirmation de commande (récapitulatif, total, livraison, délai),
  confirmation de paiement si distincte.
- Expédition avec numéro et lien de suivi, livraison confirmée.
- Annulation, remboursement et avoir émis.
- Retour reçu, retour remboursé.
- Compte : bienvenue, vérification d'adresse, réinitialisation de
  mot de passe, changement d'adresse e-mail.
- **Abandon de panier** : seulement avec **consentement** marketing,
  désinscription en un clic, jamais présenté comme transactionnel.
- Alertes internes (nouvelle commande, stock bas, échec de
  synchronisation fournisseur) vers l'équipe, distinctes des
  e-mails clients.

## Admin e-commerce

- **Produits et variantes** : création, prix, TVA, images, statuts,
  import/export quand le volume le justifie.
- **Stocks** : niveaux par variante et entrepôt, ajustements
  journalisés, alertes de stock bas, ruptures.
- **Commandes** : liste filtrable, détail, transitions de statut,
  remboursements, avoirs, factures, étiquettes et suivis.
- **Fournisseurs** : fiches, coûts, délais, synchronisations et
  leurs journaux d'écarts, commandes envoyées et suivis.
- **Promotions et codes promo**, zones et frais de livraison,
  transporteurs.
- **Rapports** : ventes par période et par produit, panier moyen,
  taux de conversion, retours et remboursements, produits en
  rupture ; chiffres issus des commandes réelles, pas d'estimations
  présentées comme des faits.
- Admin protégée : comptes nominatifs, rôles (lecture seule,
  gestion catalogue, gestion commandes, administrateur), actions
  sensibles journalisées, `noindex` sur tout l'admin.

## Recherche et filtres

- Recherche produit par nom, référence et mots-clés, résultats
  pertinents d'abord, page « aucun résultat » utile avec suggestions.
- **Filtres** par catégorie, prix, disponibilité et attributs métier ;
  tri (prix, nouveauté, popularité réelle) ; filtres et tris en URL
  partageable mais canonicalisée pour ne pas dupliquer l'index
  (convention SEO/GEO).
- Pagination ou chargement progressif sans perdre les produits en
  route ; compteurs de résultats justes.

## Avis clients

- Avis **réels** uniquement, liés à un achat quand c'est possible
  (« achat vérifié » seulement si c'est vrai), modération écrite
  (spam, propos illicites), jamais d'avis inventés ni achetés.
- Note moyenne et nombre d'avis affichés seulement s'ils existent ;
  JSON-LD `Review` / `AggregateRating` fidèle aux avis affichés.
- Réponses du marchand possibles, avis négatifs non supprimés pour
  convenance.

## SEO produit et catalogues publicitaires

- Convention SEO/GEO au **niveau e-commerce** : page produit avec
  title/description uniques, image de partage du produit 1200 × 630,
  JSON-LD `Product` + `Offer` (prix, devise, disponibilité **réels**),
  fil d'Ariane catégorie, sitemap généré incluant produits et images
  du catalogue, produits épuisés traités honnêtement (page conservée
  avec disponibilité à jour ou redirection réfléchie, pas de 404
  sauvage sur un produit référencé).
- **Catalogues publicitaires** si publicité retenue : flux produits
  **Meta**, **TikTok** et **Google Merchant** générés depuis le
  catalogue réel (prix et disponibilité à jour, images valides,
  identifiants stables), domaine vérifié, erreurs de flux suivies.
- Événements publicitaires de la convention SEO/GEO émis aux bons
  moments (`ViewContent`, `AddToCart`, `InitiateCheckout`,
  `Purchase` valeur + devise + identifiant de commande),
  dédupliqués par `event_id`, consentement avant tout pixel.

## Conformité

- **CGV** complètes et accessibles avant l'achat, **prix TTC**
  affichés, frais de livraison connus avant validation, droit de
  **rétractation UE** et formulaire type, mentions légales,
  confidentialité décrivant mesure et pixels réels.
- **RGPD** : données clients minimales, finalités écrites, durées de
  conservation (commandes et factures selon obligations légales,
  marketing selon consentement), droits d'accès et d'effacement
  traitables depuis l'admin, sous-traitants (paiement, livraison,
  e-mail, hébergement) identifiés.
- **Facturation électronique** si applicable (voir facturation),
  TVA par pays de vente selon les seuils et régimes en vigueur, à
  vérifier au cadrage avec le comptable du client — l'agent signale,
  il ne certifie pas.
- Accessibilité du parcours d'achat (clavier, libellés, contrastes,
  erreurs annoncées) : un checkout inaccessible perd des clients et
  contrevient aux obligations selon le pays.

## Sécurité et fraude de base

- Baseline sécurité de la bibliothèque, niveau ASVS selon le projet ;
  checkout et comptes en HTTPS partout, sessions et cookies durcis,
  CSRF sur les formulaires authentifiés.
- **Fraude de base** : vélocité (tentatives de paiement et codes
  promo limitées), vérifications du prestataire de paiement
  (3D Secure, signaux de risque) activées et leurs alertes suivies,
  prix et totaux toujours recalculés côté serveur, codes promo non
  devinables, aucun remboursement vers un autre moyen que celui
  d'origine sans procédure écrite.
- Journalisation des événements sensibles (paiements, remboursements,
  changements de prix et de stock, connexions admin) sans données de
  carte ni secrets.
- Sauvegardes de la base (catalogue, commandes, factures) testées en
  restauration, pas seulement planifiées.

## Métriques

- Chiffre d'affaires, nombre de commandes, panier moyen, taux de
  conversion (visites → commandes), taux d'abandon de panier et de
  checkout, retours et remboursements, produits les plus vendus et
  ruptures fréquentes, coût d'acquisition si publicité.
- Mesure via l'outil retenu à l'initialisation (GA4 et pixels selon
  convention SEO/GEO, consentement d'abord), chiffres admin issus des
  commandes ; les deux sources sont réconciliées, pas confondues.
- Tableau de bord admin sobre : les métriques qui font décider,
  datées, avec période comparable ; pas de vanity metrics.

## Déclinaison par stack et vérification

- Chaque starter web décline l'essentiel : modules ou domaines
  catalogue / commandes / paiement / livraison séparés selon
  l'architecture imposée de la stack, admin e-commerce dans l'espace
  admin du starter, fixtures catalogue et comptes de dev, aucun
  catalogue en dur.
- L'agent **checklist-verifier** étend sa checklist au e-commerce
  (catalogue en BDD, paiement test et 3D Secure, aucune carte
  stockée, webhooks vérifiés, facturation et avoirs, livraison et
  rétractation, e-mails transactionnels avec mémo anti-phishing,
  SEO produit et catalogues publicitaires, clés API en `.env`)
  avant livraison ou mise en production.

## Critères de validation

- Parcours complet testé en mode test : catalogue → panier →
  checkout → paiement test (3D Secure) → commande payée par webhook
  → facture → expédition simulée → e-mails reçus avec mémo
  anti-phishing.
- Aucun prix, stock, total ou code promo décidé par le navigateur ;
  réservation de stock et libération après échec vérifiées.
- Remboursement et avoir testés, retour et rétractation documentés.
- Clés paiement et fournisseurs en `.env`, jamais commitées ;
  aucune carte stockée ni transitant par le serveur.
- SEO produit et flux catalogues générés depuis les données réelles,
  consentement avant tout pixel, événements d'achat dédupliqués.
