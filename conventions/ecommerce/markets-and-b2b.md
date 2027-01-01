---
name: ecommerce-markets-and-b2b
description: Marchés par pays et B2B e-commerce en options activables en administration
status: draft
maturity: experimental
---

# E-commerce — marchés par pays et B2B

Ressource dédiée e-commerce, séparée des ressources génériques
préexistantes. Base qui fait foi :
`conventions/general/ecommerce.md` (langue et devise
configurables et activables en admin). Ce fichier couvre les
deux options activables qui prolongent ce socle ; aucune des
deux n'est imposée à une boutique mono-pays ou grand public.

## Modèle marchés par pays (option activable)

- **Option activable en admin** : tant qu'elle est éteinte, la
  boutique fonctionne en langue(s)/devise(s) simples du socle.
  Activée, un **marché** regroupe un ou plusieurs pays et règle,
  par marché : devise et prix (conversion ou prix fixes),
  langue(s), domaine ou sous-dossier, catalogue disponible,
  remises éligibles, taxes et droits affichés, expérience de
  thème si elle diffère.
- Condition d'activation d'un marché : tarifs d'expédition
  configurés pour ses pays (zones du modèle d'expédition,
  `conventions/ecommerce/admin-operations.md`) ; un marché sans
  livraison possible ne s'ouvre pas.
- Prix internationaux : taux de conversion ou prix fixes par
  catalogue, arrondis écrits ; le prix affiché, le prix facturé
  et la devise de la commande restent cohérents et tracés.
- Droits de douane et taxes à l'importation : calculés et
  affichés au checkout seulement si la boutique les prend en
  charge (règle écrite par marché) ; sinon, mention claire que
  des frais peuvent s'appliquer à la livraison. La conformité
  fiscale par pays se vérifie au cadrage avec le comptable du
  client ; l'agent signale, il ne certifie pas.
- Validation des adresses, téléphones et numéros fiscaux par
  pays : `conventions/validation/contact-and-business-validation.md`.

## B2B (module activable, modèle prévu)

- **Modèle de données prévu dès le socle, module activable en
  admin** : entreprises clientes et leurs emplacements,
  contacts avec permissions, conditions de paiement (délais,
  modalités), exemptions ou autoliquidation de TVA selon le pays
  et le numéro de TVA validé, catalogues et prix par entreprise
  ou par groupe, prix dégressifs par quantité.
- Un compte professionnel reste un compte identifié par e-mail
  unique avec mémo anti-phishing ; les commandes B2B suivent les
  mêmes garde-fous (photographie des lignes, facture, journal).
- Validation du numéro de TVA / numéro d'entreprise du client
  professionnel par les API gratuites (VIES et formats par pays) :
  voir la convention de validation référencée ; un numéro
  invalide ne donne ni prix HT ni autoliquidation en silence.
- Le B2B éteint ne laisse ni écrans morts ni champs obligatoires
  dans le parcours grand public ; l'activer est un réglage
  d'administration tracé, pas un redéploiement.

## Critères de validation

- Marchés éteints : aucun écran marché, boutique mono-devise
  fonctionnelle ; marché activé sans tarifs d'expédition :
  activation refusée avec la raison.
- Prix, devise et taxes d'une commande de marché cohérents de
  l'affichage à la facture.
- B2B éteint : parcours grand public inchangé ; B2B activé :
  prix catalogue entreprise appliqués côté serveur, numéro de
  TVA invalide refusé pour l'autoliquidation.
