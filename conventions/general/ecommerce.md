---
name: ecommerce
description: Convention e-commerce
status: draft
maturity: experimental
---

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
**fournisseurs et API fournisseur** éventuelles, **paiement**
(prestataires retenus — plusieurs intégrations possibles en
parallèle, choix laissé à l'utilisateur/client ; paiement en
plusieurs fois oui/non ; cryptomonnaie oui/non et mode de
règlement), **livraison** (zones, transporteurs, frais), **TVA et
pays de vente**. Brief complet qui tranche déjà : ne pas reposer,
enchaîner. Réponses tracées dans le profil du projet. Un projet non
e-commerce ne charge pas cette convention ; un projet qui vend sans
l'avoir dit est un cadrage raté à signaler.

Règles transverses qui s'appliquent toujours : login client =
adresse e-mail unique, mémo anti-phishing dans tous les e-mails,
convention SEO/GEO au niveau e-commerce, aucun secret commité,
SOLID/DRY/SCSS, code aéré et commenté simplement.

## Principe directeur : la boutique décide

**Jamais un utilisateur ne décide pour la boutique.** C'est la
boutique qui décide, en administration, ce que l'utilisateur peut
faire et voir. Toute option d'interface ou de parcours ci-dessous
est donc un **réglage d'administration**, pas un choix laissé au
visiteur. La plateforme est générique d'abord ; l'interface, les
attributs produit, les filtres, le type de fiche, le contenu
éditorial, le ton et l'identité visuelle s'adaptent ensuite à
chaque boutique, sans changer le socle.

Options configurables en admin (valeurs de départ tracées au
cadrage, modifiables sans redéploiement) :

| Option | Valeurs possibles |
|---|---|
| Top bar d'annonce | activée / désactivée + contenu |
| Barre de navigation | fixe / non fixe |
| Modale newsletter à l'arrivée | activée / désactivée |
| Mode de checkout | étape par étape / un seul bloc |
| Mini-panier | confirmation discrète / panneau coulissant / modale |
| Photos des cartes produit | carrousel sur la carte / seconde photo au survol |
| Sections d'accueil | produits épinglés / automatiques, par section |
| Badges produit | manuels / automatiques selon seuil |
| Filtres affichés | choix par catégorie |
| Comparateur | activé / désactivé par catégorie |
| Règle de livraison gratuite | seuil par envoi/fournisseur / boutique qui absorbe |
| Seuil de livraison gratuite | montant |
| Seuil d'alerte stock | quantité (e-mail aux administrateurs obligatoire) |
| Langue(s) et devise(s) | configurables, activables ; sélecteurs affichés si activés |
| Modes de paiement enregistrés | activés / désactivés (prévus dès les specs) |
| Test A/B fiche produit | variantes à comparer |
| 2FA clients | optionnelle (obligatoire pour les administrateurs) |
| Cartes cadeaux natives | activées / désactivées |
| Validation d'adresse au checkout | activée / désactivée (suggestion sans blocage définitif) |
| Marchés par pays | activés / désactivés (option) |
| Module B2B | activé / désactivé (modèle de données prévu) |
| Crédit boutique en remboursement | activé / désactivé (moyen d'origine toujours possible) |
| Choix de livraison proposé | modes affichés, ordre, défaut — réglés en admin |
| Relances de checkout abandonné | délais, nombre, canal — consentement respecté |
| Extensions activées | une par tiers nommé, choix tracé de la boutique |

**Garde-fous non configurables** — aucune option ne les désactive :
modération des avis avant publication ; produits associés toujours
validés par un administrateur (suggestions automatiques à valider
ou choix manuel) ; e-mail obligatoire aux administrateurs sous le
seuil de stock ; alerte obligatoire à l'utilisateur en cas
d'envois multiples ; compte créé au checkout ; mémo anti-phishing
dans chaque e-mail sans exception, bloc mémo verrouillé et non
supprimable dans l'éditeur d'e-mails visuel ; kits/bundles
composés en admin ; champ personnalisé similaire à un existant
impossible à recréer (anti-doublon par similarité) ; aucune
automatisation ne désactive un garde-fou ; pas de canal
Messenger, pas de caisse de magasin dans un premier temps.

## Vitrine et parcours d'achat

Détail d'assemblage : skill `ecommerce-storefront`
(`skills/frontend/ecommerce-storefront/SKILL.md`). Socle front
imposé référencé, non recopié : recherche autocomplétée,
pagination/filtres/tri en URL, accessibilité, états
chargement/vide/erreur, images responsive
(`frontend-experience.md`).

- **Structure globale** : top bar d'annonce, navigation (logo,
  méga menu catégories, recherche à côté du menu ; à droite
  recherche, panier, favoris, compte), fil d'Ariane, bouton retour
  en haut, modale newsletter si activée, footer complet (marque,
  menu détaillé, newsletter, rappel de livraison gratuite selon la
  règle active, paiement sécurisé et moyens acceptés, copyright,
  pages légales et d'aide). Pages système : 404, maintenance,
  déconnexion ; légales, FAQ/guide/support, à propos, contact.
- **Accueil** : carousel des produits mis en avant, sections de
  produits (nouveautés, collections, meilleures ventes,
  promotions) composées et ordonnées en admin, produits épinglés
  ou automatiques par section.
- **Catalogue** : grille paginée, catégories à filtres à facettes
  (prix, marque, attributs métier ; choix des filtres par
  catégorie en admin), tri ; recherche tolérante aux fautes, le
  plus pertinent mis en avant plus produits associés/équivalents ;
  états vides soignés (panier, wishlist, recherche, catégorie).
- **Carte produit** : photo, nom, prix et prix barré, badges,
  disponibilité, ajout au panier au survol avec équivalent tactile
  et clavier ; présentation des photos et badges selon les
  réglages admin ; aperçu rapide sans quitter la liste.
- **Fiche produit** : galerie, sélecteurs adaptés au type de
  produit (taille, couleur, quantité, attributs métier), variante
  mettant à jour prix/disponibilité/galerie, stock affiché et
  alerte retour en stock, avis modérés, produits associés validés,
  récemment vus, comparateur si activé pour la catégorie, articles
  de blog liés.
- **Panier et wishlist** : page panier sans aucun élément
  distrayant (règle du tunnel : panier et checkout ne servent qu'à
  terminer l'achat), mini-panier selon le réglage admin, wishlist
  avec ajout au panier. On parcourt et on remplit un panier sans
  compte ; le compte est créé au checkout.
- **Compte client** : commande en cours en évidence à l'arrivée,
  dernières commandes et rachat, suivi et retours, adresses,
  facturation et factures, modes de paiement enregistrés si
  activés, notifications gérables, wishlist, avis, alertes stock.
- **Blog/conseils** : point d'entrée SEO du site ; liaison
  articles ↔ produits dans les deux sens (achat depuis l'article,
  articles liés sur la fiche), associations définies en admin.
- **Mobile** : menu off-canvas, filtres coulissants, bouton
  d'ajout au panier fixe sur la fiche produit.

Parcours type : accueil ou blog → catégorie ou recherche → fiche
produit → panier → checkout (compte créé si absent) → paiement →
confirmation et facture → suivi dans le compte → avis modéré /
rachat.

## Catalogue produits

- **Produit** : nom, slug stable, description courte et longue,
  images dimensionnées et optimisées (voir convention SEO/GEO),
  catégories et étiquettes, marque si pertinent, statut
  (brouillon, publié, archivé), dates de création et de mise à jour.
  Le catalogue vit en **base de données**, jamais en dur dans le
  code ; fixtures de développement/test séparées des vraies données.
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
- **Kits et bundles** : produits groupés composés **en admin**
  (composition, prix du kit, présentation) ; l'utilisateur achète
  le kit tel que la boutique l'a composé, il ne compose pas à la
  place de la boutique. Stock et disponibilité du kit déduits de
  ses composants selon une règle écrite.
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
- **Alertes** de stock bas : **e-mail obligatoire aux
  administrateurs** quand le stock passe sous le seuil défini en
  admin (garde-fou, pas une option) ; **ruptures** affichées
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
  dans `.env.dist` ; identifiants par environnement (test et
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

- Parcours court et **sans aucun élément distrayant** ; mode
  **configurable en admin : étape par étape ou un seul bloc**
  (coordonnées, livraison, paiement), récapitulatif visible en
  permanence dans les deux cas.
- Arrivée et panier sans compte possibles, mais **le compte est
  créé au checkout**, avec création du mémo anti-phishing à cette
  occasion : pas de commande anonyme, chaque commande est
  rattachée à un compte identifié et chaque e-mail peut porter le
  mémo. Stock et prix revérifiés au moment de la commande, avant
  paiement ; confirmation à l'écran et par e-mail, facture
  accessible dans le compte.
- Récapitulatif complet avant paiement : produits, quantités, prix
  TTC, livraison, TVA, total, délai estimé, lien CGV et droit de
  rétractation.
- Validation serveur de tout : adresses, code promo, stock réservé,
  frais de livraison recalculés ; erreurs lisibles, panier conservé
  en cas d'échec de paiement.

## Paiement

### Principe : plusieurs intégrations, choix au cadrage

- **Plusieurs intégrations de paiement possibles**, activables en
  parallèle sur la même boutique : le choix des prestataires est
  laissé à l'utilisateur/client à l'initialisation (question de
  cadrage e-commerce), jamais imposé par la bibliothèque ni figé
  dans le code. Une boutique peut par exemple proposer carte via un
  prestataire, PayPal en complément et paiement en plusieurs fois,
  chacun activable ou désactivable par configuration.
- **Architecture adaptateur par prestataire** (SOLID) : une interface
  commune de paiement côté boutique (créer un paiement, confirmer,
  rembourser, recevoir un webhook, réconcilier un règlement) et un
  adaptateur par prestataire derrière cette interface. La boutique
  (commandes, statuts, facturation) ne dépend que de l'interface,
  jamais du SDK d'un prestataire en particulier : ajouter, retirer
  ou remplacer un prestataire ne touche ni le checkout ni les
  commandes. Chaque adaptateur traduit les statuts et erreurs de son
  prestataire vers le vocabulaire commun de la boutique.
- Chaque prestataire retenu est intégré via son SDK/API officiel, en
  **mode test** d'abord (cartes et comptes de test du prestataire,
  jamais de vraie carte ni de vrai argent en développement).
- **Tarifs indicatifs et datés, à revérifier** : les commissions
  (pourcentage + fixe par transaction, selon prestataire, moyen de
  paiement, pays et volume) évoluent ; les relever datés au cadrage
  dans le profil du projet, les revérifier avant lancement et à
  chaque renégociation, ne jamais les figer dans le code ni les
  présenter au client final comme un prix garanti.

### Familles d'intégration

- **Cartes et wallets via prestataire** (le socle par défaut) :
  - **Stripe** : défaut développeur, cartes CB/Visa/Mastercard,
    Apple Pay / Google Pay, documentation et mode test de référence.
  - **Mollie** : prestataire européen, CB, SEPA, Klarna, PayPal et
    moyens de paiement locaux européens.
  - **PayPlug** : prestataire français orienté PME.
  - **Adyen** : gros volumes, tarification négociée.
  - **Solution bancaire du client** : passerelle de sa banque si le
    client l'impose (contrat existant), intégrée comme un adaptateur
    de plus derrière l'interface commune.
  Un seul prestataire carte suffit en général ; en brancher deux se
  justifie (secours, pays, négociation), pas par défaut.
- **PayPal en complément**, pas en remplacement de la passerelle
  carte : confiance consommateur, compte PayPal et paiement en
  4 fois PayPal. Proposé à côté de la carte au checkout.
- **Paiement en plusieurs fois** : Alma (français), Klarna,
  PayPal 4X, Oney, Scalapay, selon pays et panier moyen. Points de
  vigilance : cadre du crédit à la consommation applicable depuis
  novembre 2026 (à vérifier au cadrage, mentions légales et
  informations précontractuelles affichées au checkout), coût
  marchand supérieur à la carte comptant (commission plus élevée,
  à intégrer au calcul de marge), seuils de panier et refus
  possibles gérés avec repli propre vers un autre moyen.
- **Virement SEPA** (commande en attente jusqu'à réception des
  fonds, référence de commande obligatoire, délai annoncé) et
  **prélèvement SEPA** pour le récurrent (mandat signé, conservé,
  révocable) ; **Wero** si disponible pour la boutique et ses pays
  de vente.
- **Cryptomonnaie**, seulement si le client la demande au cadrage :
  - **BTCPay Server** auto-hébergé : 0 % de commission, non-custodial
    (les fonds vont au portefeuille du marchand), Bitcoin et
    Lightning ; pas de règlement fiat — le marchand reçoit et gère
    de la crypto.
  - **CoinGate** : prestataire UE sous licence MiCA, règlement en
    euros par SEPA possible.
  - **Stripe stablecoins** si disponible pour le compte et le pays.
  - Avertissements à tracer au cadrage : NOWPayments exclut l'UE
    selon ses conditions fin 2026 ; Coinbase Commerce est fermé
    hors US/Singapour depuis mars 2026 — revérifier la disponibilité
    réelle de tout prestataire crypto avant de le proposer.
  - Volatilité : **conversion immédiate ou conservation** est une
    décision du client, tracée dans le profil du projet ; fenêtre de
    paiement et taux figés à la création du paiement, sous-paiement
    et paiement tardif gérés explicitement.
  - **Comptabilité et TVA** : la vente reste facturée en devise de
    la boutique (montant TTC, TVA comme les autres moyens) ; la
    réception crypto et sa conversion éventuelle sont tracées pour
    le comptable.
  - **Remboursement** en crypto ou en fiat : procédure écrite avant
    lancement (moyen d'origine par défaut, taux et frais précisés),
    jamais improvisée au cas par cas.
  - **Jamais de clé privée** dans le projet ni dans le dépôt :
    portefeuilles et clés restent hors application (matériel ou
    service du client), l'application ne détient que ce qu'il faut
    pour créer des demandes de paiement et vérifier les réceptions.

### Règles communes, tous prestataires

- **Jamais de carte stockée** ni transitant par le serveur de la
  boutique : page hébergée ou champs hébergés du prestataire,
  jetons seulement. La boutique ne voit pas le numéro de carte.
- **3D Secure** activé selon les règles du prestataire et de la
  réglementation (authentification forte UE), échecs gérés avec
  message clair et reprise possible.
- **Webhooks de paiement** vérifiés (signature), idempotents, un
  par prestataire derrière l'interface commune : la commande passe
  payée sur confirmation du prestataire, pas sur le retour
  navigateur du client.
- **Remboursements** totaux et partiels depuis l'admin, tracés,
  reliés à la commande et à l'avoir, par le prestataire d'origine ;
  **litiges** (chargebacks) suivis avec les pièces demandées par le
  prestataire, délais surveillés.
- Clés de chaque prestataire dans `.env`, jamais commitées ;
  montants en centimes et devise explicites dans chaque appel ;
  prestataires activés par configuration, pas par code en dur.
- **Réconciliation des règlements** : chaque règlement reçu
  (virement du prestataire, SEPA, crypto convertie) est rapproché
  des commandes payées et des commissions prélevées, écarts
  signalés ; c'est la preuve comptable que le paiement en ligne
  correspond à l'argent reçu.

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
- **Dropshipping** : chaque fournisseur déclare ses modes de
  livraison ; l'application **interroge l'API du fournisseur**
  pour récupérer modes, frais et délais, proposés automatiquement
  à l'achat (domicile, point relais ou autre : ce que chaque
  fournisseur propose réellement, jamais un mode supposé).
  Détail : skill `supplier-dropshipping`.
- **Envois multiples** : un même panier peut donner lieu à
  plusieurs modes/envois (plusieurs fournisseurs) ; **alerte
  obligatoire à l'utilisateur avant de payer**, envois et frais
  détaillés par envoi (garde-fou).
- **Livraison gratuite en multi-envois** : l'annonce « livraison
  gratuite dès X » ne vaut pas telle quelle. Deux règles, **toutes
  deux configurables en admin** : **seuil de gratuité par
  envoi/fournisseur**, ou **la boutique absorbe** les frais
  au-delà du seuil global. Le texte affiché (top bar, footer,
  panier, checkout) correspond à la règle active.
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
- Espace client : commande en cours en évidence, commandes et
  statuts, rachat, factures, retours, adresses, modes de paiement
  enregistrés si activés en admin (prévus dès les specs, pas
  forcément activés au départ), notifications et préférences de
  consentement ; aucune donnée d'un client visible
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

Un seul espace, deux niveaux de rôles (convention
`conventions/general/admin-manager.md`) : **manager** = métier du
quotidien limité (commandes et statuts, catalogue courant, stocks,
clients, rapports simples) ; **admin** = CRUD complets,
workflows/transitions, rôles/permissions,
fournisseurs/synchronisations, zones/frais, promotions,
paramètres, journaux d'audit, imports/exports. Menus filtrés par
permission, contrôle serveur, jamais deux applications séparées.
Défaut : les deux dès des utilisateurs métier non techniques ;
admin seule pour un petit projet mono-utilisateur. Question à
l'initialisation si le brief est muet.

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
- **Configuration de la boutique** : tous les réglages du tableau
  des options (top bar, navigation fixe, modale newsletter, mode
  de checkout, mini-panier, photos des cartes, sections
  d'accueil épinglées/automatiques, badges manuels/automatiques
  selon seuil, filtres et comparateur par catégorie, règle et
  seuil de livraison gratuite, seuil d'alerte stock, langues et
  devises, modes de paiement enregistrés), kits/bundles, pages de
  contenu et liaisons articles ↔ produits.
- **Marketing** : codes promo et règles de promotion, top bar,
  modale et newsletter, sections d'accueil et badges.
- **Tunnel de vente** : suivi et optimisation du parcours panier
  → checkout → paiement → confirmation.
- **Analyses** : comportement des utilisateurs sur le site
  (parcours, pages, abandons), comportements et habitudes d'achat
  (produits, paniers, récurrences), données de vente et de
  catalogue au service des décisions de la boutique ; mesure
  consentie, chiffres issus des commandes réelles.
- **Test A/B sur une fiche produit** : deux variantes comparées
  sur le comportement et l'achat, arbitrage par la boutique en
  admin.
- **Modération et validations** : avis avant publication,
  produits associés (suggestions à valider, choix manuel) —
  garde-fous, pas des options.
- **Rapports** : ventes par période et par produit, panier moyen,
  taux de conversion, retours et remboursements, produits en
  rupture ; chiffres issus des commandes réelles, pas d'estimations
  présentées comme des faits.
- Admin protégée : comptes nominatifs, rôles manager/admin (rôles
  fins éventuels : lecture seule, gestion catalogue, gestion
  commandes), actions sensibles journalisées, `noindex` sur tout
  l'espace, contrôle serveur sur chaque route et action.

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
  (« achat vérifié » seulement si c'est vrai), **modération
  obligatoire avant publication** (garde-fou : aucune option de
  publication directe ; spam et propos illicites écartés), jamais
  d'avis inventés ni achetés.
- **Produits associés / complémentaires** : forcément passés entre
  les mains d'un administrateur — **suggestions automatiques à
  valider** en admin et **choix manuel** ; rien ne s'affiche sans
  validation (garde-fou).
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
  (catalogue en BDD, paiement multi-intégrations en mode test et
  3D Secure, aucune carte stockée, webhooks vérifiés par
  prestataire, facturation et avoirs, livraison et
  rétractation, e-mails transactionnels avec mémo anti-phishing,
  SEO produit et catalogues publicitaires, clés API en `.env`)
  avant livraison ou mise en production.

## Opérations avancées, marketing, extensions, validation

Ressources dédiées e-commerce, séparées des ressources
génériques préexistantes (référencées, jamais fusionnées) :

- **Opérations d'administration** :
  `conventions/ecommerce/admin-operations.md` — commandes
  provisoires et lien de paiement (mémo dans l'e-mail), édition
  de commande avant transmission fournisseur puis annulation ou
  commande complémentaire, checkouts abandonnés et relances
  consenties, segments clients dynamiques réutilisés partout,
  remises enrichies (automatiques, acheter X obtenir Y, segment,
  cumul configurable, limites, lien/QR), automatisations
  déclencheur-conditions-actions avec garde-fous hors moteur,
  états de stock fins par fournisseur (disponible, réservé,
  entrant, indisponible), modèle d'expédition propre avec choix
  de livraison configurable en admin, retours libre-service
  (règles admin, échanges, crédit boutique activable,
  remboursement moyen d'origine toujours possible), antifraude
  avant transmission et **notation de fiabilité des
  fournisseurs** (mauvaise note à chaque alerte, score visible
  avec ses événements), pilotage de la recherche (top recherches,
  sans résultat, boosts admin), rapports personnalisables et
  attribution dernier clic, import-export CSV et actions en
  masse dès la première version, permissions fines par
  domaine/action au-delà d'admin/manager, journal d'activité
  admin visible, filtrable et non modifiable. Assemblage : skill
  `ecommerce-admin-operations`.
- **Marketing et canaux** :
  `conventions/ecommerce/marketing-and-channels.md` — envoi
  marketing intégré (campagnes, scénarios, consentement),
  **campagnes WhatsApp via l'API Meta directe** en extension
  nommée (**Messenger écarté**, aucun canal Messenger),
  **éditeur d'e-mails visuel WYSIWYG** avec bloc mémo
  anti-phishing verrouillé non supprimable, cartes cadeaux
  natives activables, canaux **Facebook, Instagram, Google et
  Amazon** à intégrer en extensions distinctes reliées au
  SEO/GEO (flux, données structurées, visibilité IA), **pas de
  caisse de magasin dans un premier temps**, avis natifs modérés
  avec plateforme tierce possible en extension, SEO/GEO/test A/B
  et Google Analytics dans le socle, Matomo en extension,
  chatbot IA en extension marketing.
- **Données personnalisées protégées** :
  `conventions/ecommerce/custom-data.md` — champs typés avec
  contrôle du type, **type verrouillable** une fois créé,
  donnée **immuable ou non** définie à la création,
  **anti-doublon par similarité** (faute d'orthographe, accent,
  pluriel, syntaxe proche : création bloquée, champs proches
  affichés).
- **Marchés et B2B** : `conventions/ecommerce/markets-and-b2b.md`
  — modèle marchés par pays en option activable, B2B modèle
  prévu et module activable.
- **Modèle d'extensions** :
  `conventions/ecommerce/extensions-model.md` — plateforme de
  base + extensions, **chaque élément cité = une extension
  distincte**, règle : socle pour l'universel, extension pour le
  tiers nommé ; catalogue des neuf familles (paiements, canaux
  de vente, fournisseurs/dropshipping, livraison/transporteurs,
  marketing/communication, avis/confiance, validation/données,
  comptabilité/facturation, analyse/mesure). Assemblage : skill
  `ecommerce-extensions`.
- **Comptabilité du socle** :
  `conventions/ecommerce/accounting-core.md` — export, FEC,
  Factur-X, TVA et rapprochement dans le socle ; connecteurs
  logiciels comptables nommés en extensions.
- **Validation téléphone/adresse/TVA** :
  `conventions/validation/contact-and-business-validation.md` —
  intégrée au socle, **API gratuites uniquement**
  (libphonenumber, libaddressinput et bases officielles
  gratuites, python-stdnum et VIES), validation d'adresse au
  checkout activable en admin avec suggestion sans blocage
  définitif, skills par stack et jeux de tests par pays.


## Critères de validation

- Parcours complet testé en mode test pour **chaque** prestataire
  activé : catalogue → panier → checkout → paiement test
  (3D Secure si carte) → commande payée par webhook → facture →
  expédition simulée → e-mails reçus avec mémo anti-phishing.
- Prestataires retenus tracés au cadrage (plusieurs fois et crypto
  oui/non, règlement crypto fiat ou conservation) ; adaptateur par
  prestataire derrière l'interface commune, aucun couplage direct
  de la boutique à un SDK.
- Aucun prix, stock, total ou code promo décidé par le navigateur ;
  réservation de stock et libération après échec vérifiées.
- Remboursement et avoir testés, retour et rétractation documentés.
- Clés paiement et fournisseurs en `.env`, jamais commitées ;
  aucune carte stockée ni transitant par le serveur.
- SEO produit et flux catalogues générés depuis les données réelles,
  consentement avant tout pixel, événements d'achat dédupliqués.
- Chaque réglage d'administration change effectivement la
  vitrine ; chaque garde-fou tient réglages au plus permissif
  (avis non publié sans modération, associé non validé invisible,
  alerte multi-envois avant paiement, e-mail stock sous seuil,
  compte et mémo créés au checkout, mémo dans chaque e-mail).
- Livraison gratuite : les deux règles testées, textes affichés
  conformes à la règle active, y compris en multi-fournisseurs ;
  modes de livraison proposés issus de l'API fournisseur.

- Opérations avancées et extensions vérifiées selon les critères
  de leurs conventions dédiées : lien de paiement avec mémo,
  édition bornée par la transmission fournisseur, relances
  consenties, segments dynamiques, anti-doublon des champs
  personnalisés, bloc mémo verrouillé dans l'éditeur d'e-mails,
  notation de fiabilité fournisseur à jour, extension désactivée
  sans casser la boutique, validation téléphone/adresse/TVA par
  pays avec des API gratuites uniquement.
