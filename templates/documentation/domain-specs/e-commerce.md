# Companion — E-commerce

Statut : draft / experimental, exemples génériques, aucun
projet réel. S'applique pendant le cadrage (BOOTSTRAP),
en complément des conventions — jamais à leur place.
Les transverses RBAC et RGPD/sécurité vivent en
conventions/policies, pas en companions.

Renvoie à la convention e-commerce, ne la recopie pas.

## Principe de cadrage

La plateforme est **générique d'abord, déclinée ensuite** :
le socle (vitrine, catalogue, panier, checkout, paiement,
commandes, admin) est commun ; ce qui change d'une boutique
à l'autre, ce sont les attributs produit, les filtres, le
type de fiche, les kits/bundles, le contenu éditorial, le
ton et l'identité visuelle. **Jamais un utilisateur ne
décide pour la boutique** : la boutique décide en
administration ce que l'utilisateur peut faire et voir
(tableau des options et garde-fous dans la convention).

Agent de construction : `ecommerce-builder`
(`agents/development/ecommerce-builder.md`) ; vitrine :
skill `ecommerce-storefront` ; fournisseurs/dropshipping :
skill `supplier-dropshipping`.

## Contenu

- Détail qui fait foi : `conventions/general/ecommerce.md`
  (principe directeur, options configurables en admin,
  garde-fous non configurables, vitrine et parcours,
  catalogue, panier, checkout avec compte créé au checkout,
  paiement, fournisseurs et dropshipping, livraison et
  envois multiples, commandes, admin complet dont marketing,
  tunnel, analyses et test A/B) — non recopié ici.
- Manques propres au client : déclinaison (attributs,
  filtres par catégorie, type de fiche, kits, éditorial,
  ton, identité), stock propre ou dropshipping, fournisseurs
  et API, TVA/pays, livraison et règle de livraison gratuite,
  valeurs de départ des réglages d'administration.
- DoR : prestataire de paiement choisi, CGV/RGPD, prix TTC
  recalculés serveur, seuils définis (livraison gratuite,
  alerte stock, badges automatiques), contenus légaux à
  rédiger par la boutique.
- Anti-patterns : carte stockée, prix de confiance côté
  front, avis fabriqués ou publiés sans modération, produits
  associés affichés sans validation admin, commande anonyme
  sans compte ni mémo anti-phishing, annonce de livraison
  gratuite incohérente avec les envois réels, mode de
  livraison promis sans déclaration du fournisseur, option
  de parcours laissée au visiteur au lieu d'un réglage admin.

## Questions d'initialisation propres au domaine

À poser si le brief est muet, en plus des questions d'initialisation canoniques de `BOOTSTRAP.md`
de BOOTSTRAP (référencées, non recopiées) ; réponses tracées
dans le profil du projet.

- Déclinaison : quels attributs métier par catégorie, quels
  filtres, quel type de fiche, quels kits/bundles, quel
  contenu éditorial (blog lié aux produits) ?
- Stock propre, dropshipping ou mixte ? Fournisseurs et API
  (modes de livraison déclarés : domicile, point relais) ?
- Règle de livraison gratuite en multi-envois : seuil par
  envoi/fournisseur ou boutique qui absorbe ? Seuil ?
- Réglages de départ : mode de checkout, mini-panier, photos
  des cartes, sections d'accueil, badges, comparateur,
  langues et devises activées ?
- Paiement : prestataires, plusieurs fois, cryptomonnaie ?
  Modes de paiement enregistrés activés dès le départ ?
- TVA, pays de vente, zones et frais de livraison ?
