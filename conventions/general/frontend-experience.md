---
name: frontend-experience
description: Socle front imposé — recherche autocomplétée, pagination/filtres/tri en URL, upload partagé, notifications in-app, PWA, accessibilité, états chargement/vide/erreur, images responsive.
status: draft
maturity: experimental
---

# Convention — Expérience front (socle imposé)

S'applique à toute interface web, quelle que soit la stack.
Sélecteur de langue : voir `multilingual-application.md`.
Génération des variantes d'images : voir `backend-services.md`.

## 1. Recherche (si contenu cherchable)

- Recherche dans le **header**, **suggestions pendant la frappe**
  (autocomplétion), navigation **au clavier** complète
  (flèches, Entrée, Échap), page de **résultats** dédiée.
- Question d'initialisation (BOOTSTRAP question « Recherche ») ; sans objet
  si aucun contenu cherchable.

## 2. Pagination, filtres, tri

- **Pagination par défaut sur toute liste** (site et admin) ;
  **jamais la liste complète envoyée au client**.
- **Filtres et tri dans l'URL** (partageables, retour arrière
  fonctionnel), taille de page **configurable**.

## 3. Upload

- **Composant partagé unique** : glisser-déposer, **aperçu**
  (image notamment), **progression**, limites (taille, formats)
  **annoncées avant** l'envoi.
- **Validation serveur systématique** (type réel, taille,
  dimensions) : le contrôle client ne remplace jamais le serveur.

## 4. Notifications in-app (si comptes)

- **Cloche avec compteur** de non-lus, états **lu/non-lu**,
  **préférences au profil** (quels événements notifient).
- Question d'initialisation (BOOTSTRAP question « Notifications in-app ») ; sans objet
  sans comptes.

## 5. PWA

- Question d'initialisation (BOOTSTRAP question « PWA ») : **défaut
  non pour un site vitrine**, **oui proposé pour une
  application à usage mobile quotidien**.
- Si oui : **installable** (manifest, icônes aux tailles
  requises), **hors-ligne basique** (page de repli, données
  essentielles), **jamais de cache agressif** servant du périmé
  en silence : stratégie de mise à jour explicite et visible.

## 6. Accessibilité (socle imposé, non optionnel)

- **Focus visible** partout, **lien d'évitement** (« aller au
  contenu »), **contrastes** suffisants en thème clair **et**
  sombre, zones tactiles **44 px minimum**, **libellés pour
  lecteurs d'écran** (`aria-label` traduit, jamais d'icône seule
  sans texte), **clavier complet** (tout est atteignable et
  actionnable sans souris, ordre de tabulation logique).

## 7. États chargement / vide / erreur

- Partout où des données arrivent : état de **chargement**
  explicite, état **vide avec action** proposée (créer,
  réinitialiser les filtres…), état d'**erreur récupérable**
  (message clair + réessayer).
- **Jamais d'écran blanc**, jamais de spinner infini sans message.

## 8. Images responsive

- `srcset`/`sizes` sur les images de contenu, **WebP/AVIF si
  possible** (repli format d'origine), **lazy loading hors
  écran**, **dimensions déclarées** (`width`/`height` ou ratio)
  pour éviter les sauts de mise en page.
- Les variantes servies sont générées côté back : voir
  `backend-services.md` §1.

## Clause sans objet

Interface web uniquement ; sans objet CLI, bibliothèque, API
seule. Recherche et notifications suivent leurs conditions
(contenu cherchable, comptes) ; l'accessibilité et les états
(§6, §7) ne se négocient pas dès qu'il y a une interface.
