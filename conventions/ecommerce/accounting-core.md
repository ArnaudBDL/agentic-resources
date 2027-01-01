---
name: ecommerce-accounting-core
description: Comptabilité et facturation e-commerce dans le socle (export, FEC, Factur-X, TVA, rapprochement), connecteurs logiciels nommés en extensions
status: draft
maturity: experimental
---

# E-commerce — comptabilité et facturation du socle

Ressource dédiée e-commerce, séparée des ressources génériques
préexistantes. Base qui fait foi :
`conventions/general/ecommerce.md` (factures, avoirs,
réconciliation des règlements). Découpage retenu : la
comptabilité et la facturation vivent **majoritairement dans le
socle** ; seuls les **connecteurs vers des logiciels comptables
nommés** sont des extensions distinctes (tiers nommé = extension,
voir `conventions/ecommerce/extensions-model.md`).

## Dans le socle

- **Facturation** : facture par commande payée, mentions légales
  complètes, numérotation séquentielle sans trou, HT/TVA/TTC par
  taux, PDF téléchargeable par le client et conservé selon les
  durées légales ; avoirs reliés à la facture d'origine, jamais
  de facture modifiée après émission.
- **Facturation électronique** : génération au format en vigueur
  pour le pays et le type de client quand elle s'applique, dont
  **Factur-X** (PDF avec données structurées embarquées) quand
  c'est le format retenu ; format et plateforme vérifiés au
  cadrage, pas inventés. Le PDF client et le fichier structuré
  portent les mêmes montants, issus des mêmes données figées à
  l'émission.
- **TVA** : taux par produit/catégorie, règles par pays de vente
  et type de client (particulier, professionnel avec numéro de
  TVA validé, autoliquidation), calcul centralisé dans un seul
  service testé ; récapitulatifs de TVA par période et par taux
  exportables pour la déclaration, seuils et régimes vérifiés au
  cadrage avec le comptable du client.
- **Export comptable générique** : écritures ou journaux de
  ventes, remboursements, avoirs, cartes cadeaux (vente et
  utilisation), frais de port, commissions des prestataires de
  paiement — export CSV structuré et documenté (colonnes,
  encodage, période), régénérable sans doublon.
- **FEC** (fichier des écritures comptables, quand la
  réglementation du pays l'exige) : génération depuis les
  écritures de la boutique au format attendu, contrôles de
  cohérence avant export (totaux, séquences, périodes closes).
- **Rapprochement** : chaque règlement reçu (prestataire de
  paiement, SEPA, crypto convertie) rapproché des commandes
  payées, des remboursements et des commissions ; écarts
  signalés en admin, jamais absorbés en silence. Clôture de
  période : une période close ne se réécrit pas, les corrections
  passent par des écritures nouvelles tracées.
- Numéros fiscaux des clients professionnels validés par les API
  gratuites : `conventions/validation/contact-and-business-validation.md`.

## En extensions

- **Connecteur logiciel comptable nommé** : une extension
  distincte par logiciel (envoi des factures/écritures, plan de
  comptes du client, journal des envois et des rejets,
  réessais sans doublon). Le socle ne dépend d'aucun logiciel :
  sans extension, l'export générique et le FEC suffisent au
  comptable.
- Plateforme de facturation électronique tierce nommée, si le
  pays ou le client l'impose : extension distincte, le socle
  garde la génération des données et l'archivage légal.

## Critères de validation

- Facture et avoir cohérents, séquence sans trou, Factur-X
  lisible et montants identiques au PDF quand le format est
  activé.
- Export d'une période régénéré : mêmes écritures, aucun doublon ;
  FEC contrôlé (totaux, période close non réécrite).
- Rapprochement : règlement de test rapproché, écart volontaire
  signalé en admin.
- Sans aucune extension comptable, la boutique exporte tout ce
  qu'il faut à son comptable.
