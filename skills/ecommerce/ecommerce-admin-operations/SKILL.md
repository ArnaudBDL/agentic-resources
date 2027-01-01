---
name: ecommerce-admin-operations
description: >
  Construire les opérations d'administration avancées d'une
  boutique e-commerce générique, quelle que soit la stack :
  commandes provisoires et lien de paiement, édition de commande
  avant transmission fournisseur, checkouts abandonnés et
  relances consenties, segments clients dynamiques, remises
  enrichies, automatisations déclencheur-conditions-actions,
  états de stock fins par fournisseur, modèle d'expédition
  configurable, retours libre-service, antifraude et notation de
  fiabilité fournisseur, pilotage de la recherche, rapports et
  attribution, import-export CSV et actions en masse, permissions
  fines, journal d'activité. À utiliser dès qu'une boutique
  dépasse le catalogue/commandes de base. / Build the advanced
  admin operations of a generic e-commerce shop on any stack.
---

# Opérations d'administration e-commerce

Statut : draft / experimental. Règles qui font foi :
`conventions/ecommerce/admin-operations.md` et, pour la base,
`conventions/general/ecommerce.md` — non recopiées ici. Ce skill
dit dans quel ordre assembler ; le marketing et les canaux
relèvent de `conventions/ecommerce/marketing-and-channels.md`,
les extensions du skill `ecommerce-extensions`.

## Entrées

- Réglages de la boutique : relances d'abandon, cumul des
  remises, seuils antifraude et d'attente, règles de retour,
  crédit boutique activé ou non, rôles au-delà d'admin/manager.
- Fournisseurs et leur mode de transmission (le point de non-
  retour de l'édition de commande en dépend).

## Ordre d'assemblage

1. **Objets de plateforme d'abord** : segment dynamique, remise
   enrichie, automatisation, état de stock fin, profil
   d'expédition, rôle personnalisé — modèles et services serveur
   testés avant les écrans.
2. **Commandes** : provisoires + lien de paiement (e-mail avec
   mémo anti-phishing, expiration, usage unique), édition avant
   transmission avec historique, annulation ou commande
   complémentaire après transmission.
3. **Abandons et relances** : liste admin, relance configurable,
   consentement et mémo, rapport d'efficacité, purge.
4. **Automatisations** : moteur, modèles fournis, journal
   d'exécution ; vérifier qu'aucune automatisation ne peut
   désactiver un garde-fou du socle.
5. **Stock et expédition** : états disponible/réservé/entrant/
   indisponible par fournisseur, zones et profils, choix de
   livraison configurable en admin, repli forfaitaire.
6. **Retours libre-service** : règles admin, échanges, crédit
   boutique si activé, remboursement moyen d'origine toujours
   possible.
7. **Antifraude et fiabilité** : score avant transmission,
   attente configurable, litiges en admin, mauvaise note
   fournisseur à chaque alerte avec l'événement journalisé.
8. **Pilotage** : recherche (top termes, sans résultat, boosts),
   rapports fixes et explorations, attribution dernier clic,
   export.
9. **Productivité et contrôle** : import-export CSV avec aperçu
   et rapport d'erreurs, actions en masse, vues sauvegardées,
   permissions fines vérifiées côté serveur, journal d'activité
   non modifiable.

## Vérification

- Les critères de validation de
  `conventions/ecommerce/admin-operations.md`, un par un, en
  mode test : lien de paiement expiré refusé, édition après
  transmission impossible, relance seulement consentie, segment
  dynamique à jour sans action manuelle, cumul de remises juste
  côté serveur, alerte antifraude mettant la commande en attente
  et notant le fournisseur, import CSV sans écrasement silencieux,
  rôle limité refusé côté serveur.
