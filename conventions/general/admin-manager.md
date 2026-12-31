---
name: admin-manager
description: Espace d'administration unique à deux niveaux de rôles — manager (métier du quotidien, limité) et admin (CRUD complets, workflows, configurations poussées) — menus filtrés par permission, contrôle serveur, jamais deux applications séparées.
status: draft
maturity: experimental
---

# Convention — Admin et manager

## Principe

Un projet avec administration a **un seul espace** d'administration
et **deux niveaux de rôles** : **manager** et **admin**. Jamais deux
applications séparées, jamais deux back-offices dupliqués : même
espace, mêmes écrans de base, menus et actions filtrés par
permission, contrôle d'accès **côté serveur** sur chaque route et
chaque action (masquer un menu ne protège rien).

Une administration réduite à quelques écrans de consultation ne
suffit pas : dès qu'il y a des données métier à gérer, l'espace
couvre le quotidien (manager) et la configuration complète (admin).

## Manager — le métier du quotidien, limité

Le manager est l'espace des utilisateurs métier non techniques,
pensé pour le travail de tous les jours, sans accès aux réglages
sensibles :

- **Commandes et statuts** : liste, détail, transitions courantes
  autorisées (préparation, expédition, annulation selon règles),
  recherche et filtres.
- **Catalogue courant** : consultation et ajustements simples
  (disponibilité, prix courant si le cadrage l'autorise), sans
  restructuration.
- **Stocks** : niveaux, alertes de stock bas, ajustements simples
  journalisés.
- **Clients** : consultation, historique, coordonnées, sans
  suppression ni export massif.
- **Rapports simples** : chiffres du quotidien (ventes du jour,
  commandes en attente, ruptures), lisibles sans formation.

Le manager ne voit ni les paramètres, ni les rôles, ni les
fournisseurs, ni les journaux d'audit : ce qui n'est pas dans ses
permissions n'apparaît pas dans ses menus et est refusé côté
serveur.

## Admin — CRUD complets et configurations poussées

L'admin a accès à tout, dans le même espace :

- **CRUD complets de toutes les entités** du projet (création,
  lecture, mise à jour, suppression ou archivage selon les règles
  métier), y compris les entités de référence.
- **Workflows et transitions** : définition et réglage des statuts,
  transitions autorisées et leurs conditions.
- **Rôles et permissions** : attribution des rôles manager/admin
  (et rôles fins éventuels), comptes nominatifs, jamais de compte
  partagé.
- **Fournisseurs et synchronisations** : fiches fournisseurs, API
  fournisseur, imports catalogue, synchronisations stock/prix,
  journaux d'écarts et relances.
- **Zones et frais** : zones de livraison, transporteurs, frais,
  règles de TVA quand le projet en a.
- **Promotions** : promotions, codes promo, conditions et périodes.
- **Paramètres** : réglages de l'application, e-mails, intégrations
  (clés par l'environnement, jamais affichées en clair).
- **Journaux d'audit** : qui a fait quoi, quand, sur quelle entité ;
  actions sensibles journalisées, consultation réservée à l'admin.
- **Imports et exports** : import/export des entités (catalogue,
  clients, commandes) avec validation, rapport d'erreurs et
  traçabilité.

## Règles communes

- **Un seul espace** : `pages/admin/` + `layouts/admin/` (ou
  l'équivalent de la stack) portent les deux niveaux ; le manager
  n'est pas un second back-office.
- **Menus filtrés par permission** et **contrôle serveur** sur
  chaque route/action ; un accès direct par URL sans permission est
  refusé, pas seulement caché.
- **Comptes nominatifs**, login = adresse e-mail unique, `noindex`
  sur tout l'espace, aucune donnée sensible dans les URLs.
- **Journalisation** des actions sensibles des deux niveaux.
- Les écrans manager restent simples et guidés (vocabulaire métier,
  pas de jargon technique) ; la puissance est côté admin.

## Question d'initialisation

Si le brief est muet, demander : **admin seule, ou admin +
manager ?**

- **Défaut : les deux** dès qu'il y a des utilisateurs métier non
  techniques (équipe, client qui gère son activité au quotidien).
- **Admin seule** pour un petit projet mono-utilisateur, où la même
  personne fait le quotidien et la configuration.
- Brief complet qui tranche : ne pas reposer, enchaîner. Réponse
  tracée dans le profil du projet.

La question se pose avec la question « admin nécessaire ? » :
administration présumée nécessaire, puis niveau(x) retenu(s).

## Déclinaisons

- **E-commerce** : manager = commandes/statuts, catalogue courant,
  stocks, clients, rapports simples ; admin = produits/variantes
  complets, fournisseurs/synchronisations, zones/frais,
  promotions, paramètres paiement/livraison, audit, imports/exports
  (voir `conventions/general/ecommerce.md`, section
  « Admin e-commerce »).
- **Starters web** : chaque starter décline l'espace unique à deux
  niveaux dans son README ; les vues restent `pages/admin/` +
  `layouts/admin/`, permissions par rôle.
- **API** : si une API admin est retenue, mêmes permissions côté
  serveur ; le manager n'accède jamais aux endpoints admin.

## Noms et question obligatoire

**Admin = administration globale, accès complet** (features, marketing, contenu, base) ; **manager = accès métier limité** (commandes, validation). Brief muet sur l'admin/manager : question regroupée obligatoire à l'initialisation, jamais de choix silencieux.
