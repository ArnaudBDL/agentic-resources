---
name: ecommerce-extensions
description: >
  Définir et brancher une extension e-commerce distincte sur la
  plateforme générique, quelle que soit la stack : manifeste,
  activation en administration, permissions séparées, points
  d'extension du socle, secrets hors dépôt, webhooks vérifiés et
  idempotents, journal et réessais, désactivation sans casser la
  boutique. À utiliser pour chaque tiers nommé (paiement, canal,
  fournisseur, transporteur, marketing, avis, validation,
  comptabilité, mesure) — un élément cité = une extension
  distincte. / Define and wire one distinct e-commerce extension
  for each named third party on any stack.
---

# Extension e-commerce distincte

Statut : draft / experimental. Règles qui font foi :
`conventions/ecommerce/extensions-model.md` (règle socle contre
tiers nommé, contrat d'extension, catalogue des neuf familles)
et `conventions/general/ecommerce.md` pour les garde-fous —
non recopiées ici.

## Entrées

- Le tiers nommé et sa famille (paiements, canaux de vente,
  fournisseurs/dropshipping, livraison/transporteurs,
  marketing/communication, avis/confiance, validation/données,
  comptabilité/facturation, analyse/mesure), sa documentation,
  ses environnements de test, ses coûts datés.
- Ce que la boutique active réellement : une extension du
  catalogue n'est jamais activée par défaut sans choix tracé.

## Assemblage

1. **Manifeste** : identifiant unique, famille, version,
   compatibilité plateforme, permissions demandées par domaine et
   action, réglages d'admin propres, données créées, champs
   personnalisés préfixés par l'extension.
2. **Adaptateur derrière l'interface commune** de la famille
   (paiement, canal, transporteur, fournisseur, avis, mesure) :
   la boutique ne dépend que de l'interface, jamais du SDK du
   tiers ; les statuts et erreurs du tiers sont traduits dans le
   vocabulaire de la boutique.
3. **Activation en admin** : réglages, mode test d'abord, clés
   dans `.env` (vides dans `.env.dist`), environnements séparés ;
   désactivation propre, désinstallation avec sort des données
   choisi et tracé.
4. **Webhooks et synchronisations** : signature vérifiée,
   idempotence, rejeu sans double effet, journal des appels et
   des écarts, échecs signalés et rejouables ; l'extension en
   panne ne bloque ni le checkout ni les autres extensions.
5. **Garde-fous intacts** : modération des avis, mémo
   anti-phishing verrouillé dans les e-mails, compte au checkout,
   alerte multi-envois, remboursement moyen d'origine toujours
   possible — l'extension s'y branche, elle ne les contourne pas.

## Vérification

- Extension activée en mode test, parcours complet de sa famille
  (paiement test, flux canal généré, commande transmise, suivi
  remonté…) ; webhook rejoué sans double effet.
- Extension désactivée : la boutique vend toujours, aucune donnée
  du socle perdue ; permissions limitées au manifeste, vérifiées
  côté serveur.
- Deux extensions de la même famille actives en parallèle sans
  conflit ; stock décrémenté une seule fois par commande.
