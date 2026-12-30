---
name: catalog-cart
description: >
  Concevoir et implémenter un catalogue générique et un panier
  d'achat en PHP (session ou compte) : totaux calculés côté
  serveur en centimes, prix figés à la commande, gestion du
  stock et point d'extension paiement. À utiliser dès qu'un
  projet PHP vend des articles, prestations ou abonnements
  via un panier. / Design a generic catalog and shopping cart
  in PHP with server-side totals in cents, frozen order prices,
  stock handling and a payment extension point.
---

# Catalogue et panier (PHP)

Statut : draft / experimental. À valider sur le projet créé,
notamment les règles fiscales et de stock propres au métier.

## Objectif

Fournir un modèle catalogue + panier + commande réutilisable,
indépendant du domaine (produits, prestations, places…), où
**le serveur est la seule source de vérité pour les prix** :
le navigateur ne transmet jamais un montant.

## Entrées

- Nature des articles : physiques (stock), prestations (créneaux),
  numériques, abonnements ; variantes éventuelles (taille, formule).
- Devise(s), règles de TVA/taxes, frais de port ou de service.
- Panier visiteur (session), compte obligatoire, ou les deux
  avec fusion à la connexion.
- Prestataire de paiement envisagé (point d'extension, voir plus bas).
- Moteur SQL du projet et conventions déjà en place
  (routes nommées, CSRF, compte utilisateur le cas échéant).

## Modèle de données (générique)

- `catalog_items` : `id`, `slug` unique, `name`, `description`,
  `price_cents` (entier), `currency`, `tax_rate_bp` (points de
  base, ex. 2000 = 20 %), `stock` nullable (null = illimité),
  `active`, horodatages. Jamais de flottant pour l'argent.
- `carts` : `id`, `user_id` nullable, `session_token` nullable,
  `status` (`open`, `converted`, `abandoned`), horodatages.
- `cart_items` : `cart_id`, `item_id`, `quantity`, clé unique
  `(cart_id, item_id)` ; aucun prix stocké ici, ou prix indicatif
  recalculé à chaque affichage.
- `orders` : `id`, `user_id`/e-mail, `status` (`pending_payment`,
  `paid`, `fulfilled`, `cancelled`, `refunded`),
  `total_cents`, `tax_cents`, `currency`, horodatages.
- `order_items` : `order_id`, `item_id`, `name_snapshot`,
  `unit_price_cents`, `tax_rate_bp`, `quantity` — **prix et
  libellés figés** au moment de la commande, insensibles aux
  modifications ultérieures du catalogue.

## Instructions

1. **Catalogue** : lecture publique des articles `active`
   seulement ; page article par slug (route nommée) ; prix
   affiché formaté depuis les centimes, jamais recalculé en JS.
2. **Panier session** : identifiant de panier en session
   sécurisée (cookie HttpOnly/SameSite), lignes en base ou en
   session selon le projet — trancher à l'interview et noter.
   Ajout/modification/retrait en POST + CSRF, quantités bornées
   (min 1, max = stock ou plafond métier).
3. **Panier compte** : à la connexion, fusionner le panier
   session dans le panier du compte (addition des quantités,
   plafonnée au stock), puis invalider le panier session.
4. **Totaux serveur, en centimes** : sous-total, taxes par taux,
   frais, total — calculés côté serveur à chaque affichage et
   **recalculés au moment de la commande**. Arrondis : définir
   la règle (par ligne ou par total) et l'appliquer partout.
5. **Stock** : vérifier à l'ajout (indicatif) et **réserver/
   décrémenter à la commande** dans une transaction
   (`UPDATE … WHERE stock >= :qty`, contrôler les lignes
   touchées) ; libérer le stock si le paiement échoue ou expire
   selon la règle métier. Jamais de stock négatif.
6. **Commande** : créer `orders` + `order_items` figés en une
   transaction, statut `pending_payment`, puis seulement
   appeler le paiement. Le panier passe `converted`.
7. **Paiement = point d'extension** : interface du projet
   (`PaymentGateway::charge(Order): PaymentResult` ou
   redirection hébergée), implémentation par prestataire
   branchée au projet. Aucune donnée de carte ne transite par
   l'application ; confirmation par webhook signé du
   prestataire, idempotente (même événement rejoué = même
   résultat), jamais par le seul retour navigateur.
8. **Après paiement** : statut `paid`, e-mail de confirmation
   (avec mémo anti-phishing si compte utilisateur), facture
   selon les obligations du projet ; échec/expiration :
   statut et stock traités selon la règle notée à l'étape 5.
9. **Sécurité** : requêtes préparées, CSRF sur tous les POST,
   contrôle d'appartenance (un utilisateur ne voit que ses
   commandes), limitation de débit sur ajout/commande,
   journaux sans données de paiement.
10. **Tests** : totaux (taxes mixtes, arrondis), fusion de
    paniers, stock insuffisant concurrent, prix modifié entre
    panier et commande (le prix figé fait foi), webhook rejoué.

## Vérification

- Modifier un prix catalogue : les commandes passées ne bougent
  pas, les paniers ouverts affichent le nouveau prix.
- Forger un POST avec un prix/total inventé : ignoré, le total
  serveur fait foi.
- Commander le dernier exemplaire deux fois en parallèle :
  une seule commande aboutit, stock jamais négatif.
- Rejouer le webhook de paiement : pas de double statut/facture.
- Panier session puis connexion : fusion correcte, plafonds tenus.

## Limites

Hors périmètre : codes promo complexes, multi-devises avec taux
de change, marketplace multi-vendeurs, abonnements récurrents
complets (le modèle peut les amorcer, la logique de renouvellement
est un chantier séparé). Fiscalité : les taux et mentions légales
relèvent du projet et de son conseil, pas de cette skill.
Aucun prestataire n'est imposé ; aucun secret de paiement dans
le dépôt (`.env`, clés vides dans `.env.example`).
