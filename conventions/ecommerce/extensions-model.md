---
name: ecommerce-extensions-model
description: Modèle d'extensions e-commerce (plateforme de base + extensions distinctes, règle socle contre tiers nommé, catalogue des neuf familles)
status: draft
maturity: experimental
---

# E-commerce — modèle d'extensions et catalogue des familles

Ressource dédiée e-commerce, séparée des ressources génériques
préexistantes. Base qui fait foi :
`conventions/general/ecommerce.md`. Assemblage d'une extension :
skill `ecommerce-extensions`
(`skills/ecommerce/ecommerce-extensions/SKILL.md`).

## Principe

La plateforme est une **base (socle) + des extensions**. Règle de
découpage, sans exception :

- **Socle** pour l'universel : ce que toute boutique doit avoir
  ou pouvoir régler sans dépendre d'un tiers (vitrine, catalogue,
  panier, checkout, commandes, admin, segments, remises,
  automatisations, avis natifs modérés, e-mail intégré,
  validation téléphone/adresse/TVA, comptabilité et facturation,
  SEO/GEO, test A/B, Google Analytics…).
- **Extension** pour le **tiers nommé** : dès qu'une fonction
  dépend d'un prestataire, d'une plateforme ou d'un logiciel
  nommé, c'est une extension. **Chaque élément cité = une
  extension distincte** : on n'installe pas « les paiements »,
  on active l'extension de tel prestataire ; on n'installe pas
  « les canaux », on active l'extension de tel canal. Deux
  prestataires de la même famille = deux extensions, activables
  en parallèle quand la famille le permet (paiement notamment).
- Une extension ne redéfinit ni ne contourne les garde-fous du
  socle (modération des avis, mémo anti-phishing verrouillé,
  compte au checkout, alerte multi-envois, remboursement par le
  moyen d'origine toujours possible). Elle s'y branche.

## Contrat d'une extension

- **Manifeste** : identifiant unique, nom, famille, version,
  compatibilité avec la version de la plateforme, permissions
  demandées (par domaine et action, séparées des rôles du
  socle), réglages d'administration propres, données créées.
- **Activation en admin** par la boutique, sans redéploiement
  quand la stack le permet ; désactivation propre (la boutique
  continue de vendre), désinstallation avec choix écrit du sort
  des données (conserver, exporter, supprimer).
- **Points d'extension du socle** : événements (commande, stock,
  client, avis…), interfaces communes (paiement, canal,
  transporteur, fournisseur, avis, mesure), écrans d'admin
  déclarés, champs personnalisés préfixés par l'extension
  (`conventions/ecommerce/custom-data.md`).
- **Secrets** dans `.env` ou le coffre de configuration, jamais
  commités, clés vides dans `.env.dist`, environnements test et
  production séparés quand le tiers le permet ; mode test
  d'abord, jamais d'argent réel en développement.
- **Journal** : appels au tiers, webhooks entrants vérifiés
  (signature, idempotence, rejeu sans double effet), échecs
  signalés et rejouables ; une extension en panne ne bloque ni
  le checkout ni les autres extensions.
- Coûts du tiers relevés datés au cadrage (commissions,
  abonnement, coût par message ou par commande), jamais présentés
  comme gratuits ni figés dans le code.

## Catalogue des neuf familles

Statut : draft / experimental. Les éléments énumérés sont des
extensions distinctes à définir une par une ; une famille validée
ne vaut pas activation par défaut — la boutique active ce qu'elle
retient au cadrage.

### 1. Paiements

Chacune une extension distincte, activables en parallèle
derrière l'interface commune de paiement de la convention
e-commerce : **Stripe**, **PayPal**, **Mollie**, **PayPlug**,
**Adyen**, **paiement en plusieurs fois** (prestataire retenu au
cadrage), **SEPA** (virement et prélèvement), **crypto**
(mode de règlement décidé au cadrage). Solution bancaire du
client : une extension de plus, même contrat.

### 2. Canaux de vente

Chacun une extension distincte, flux depuis le catalogue réel :
**Facebook**, **Instagram**, **Google Merchant**, **Amazon**,
**TikTok Shop**, **Pinterest**, **flux générique comparateurs**
(format documenté, un flux par comparateur retenu). Pas de
caisse de magasin (POS) dans un premier temps. Détail :
`conventions/ecommerce/marketing-and-channels.md`.

### 3. Fournisseurs et dropshipping

Chacune une extension distincte : **connecteur générique API**
(fournisseur sans connecteur nommé, contrat d'API documenté),
**import catalogue**, **synchronisation des stocks** (et prix),
**transmission des commandes**, **suivi d'expédition**,
**notation de fiabilité** des fournisseurs (score et événements,
voir `conventions/ecommerce/admin-operations.md`), et
**connecteurs nommés par plateforme** fournisseur (une extension
par plateforme retenue). Base : skill `supplier-dropshipping`.

### 4. Livraison et transporteurs

Le modèle d'expédition (zones, profils, tarifs, choix
configurable en admin) est dans le socle ; les extensions sont
les branchements nommés, chacune distincte : **connecteur
transporteur nommé** (une par transporteur retenu : tarifs en
temps réel, suivi), **points relais** d'un réseau nommé,
**suivi de colis agrégé** multi-transporteurs, **livraison
locale / coursier** nommé. Aucun mode promis que le
transporteur ou le fournisseur n'a pas déclaré.

### 5. Marketing et communication

L'envoi e-mail intégré, les segments et les scénarios sont dans
le socle. Extensions, chacune distincte : **WhatsApp via l'API
Meta directe**, **chatbot IA** branché sur le site et le chat
(réponses fondées sur le catalogue et les pages réelles,
transfert humain toujours possible), **prestataire e-mailing
nommé** (alternative d'envoi), **SMS** via un prestataire nommé.
**Messenger est écarté** : aucune extension Messenger.
Détail : `conventions/ecommerce/marketing-and-channels.md`.

### 6. Avis et confiance

Les avis natifs modérés sont dans le socle. Extensions, chacune
distincte : **plateforme d'avis tierce nommée** (une par
plateforme, choix de l'administrateur), **questions-réponses
produit**, **photos clientes** (contenu déposé, modéré avant
publication comme les avis). La modération obligatoire et
l'honnêteté des avis s'imposent à toutes.

### 7. Validation et données

**Intégré au socle**, pas en extensions : validation
**téléphone**, **adresse postale**, **TVA / numéro
d'entreprise** par pays avec des API gratuites uniquement
(`conventions/validation/contact-and-business-validation.md`),
et **consentement cookies**. Extensions, chacune distincte :
**antifraude avancé** d'un prestataire nommé (au-delà du score
du socle), **vérification d'âge** par un prestataire nommé
(quand la loi ou le produit l'exige).

### 8. Comptabilité et facturation

**Majoritairement dans le socle** : factures et avoirs, export
comptable générique, **FEC**, **Factur-X**, **TVA**,
**rapprochement** des règlements
(`conventions/ecommerce/accounting-core.md`). Extensions,
chacune distincte : **connecteur logiciel comptable nommé**
(une par logiciel), plateforme de facturation électronique
tierce nommée si imposée.

### 9. Analyse et mesure

Dans le **socle** : **SEO**, **GEO**, **test A/B** de fiche
produit, **Google Analytics** (consentement d'abord), rapports
et attribution du socle. Extension distincte : **Matomo**
(auto-hébergé ou cloud, option de la boutique, hors socle car
lourd à gérer pour la plateforme). Tout autre outil de mesure
nommé suit la même règle : une extension par outil.

## Critères de validation

- Activer puis désactiver une extension ne casse ni le checkout
  ni les données du socle ; ses permissions sont celles du
  manifeste, pas plus.
- Deux extensions de la même famille (deux paiements, deux
  canaux) coexistent sans se marcher dessus ; stock décrémenté
  une seule fois quelle que soit l'origine de la commande.
- Webhook d'extension rejoué : aucun double effet ; extension en
  panne signalée en admin, boutique toujours vendable.
- Aucun élément du catalogue n'est activé par défaut sans choix
  tracé de la boutique ; aucun canal Messenger, aucune caisse
  magasin dans l'admin.
