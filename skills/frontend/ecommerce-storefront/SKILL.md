---
name: ecommerce-storefront
description: >
  Construire la vitrine et le parcours d'achat d'une boutique
  e-commerce générique, quelle que soit la stack : structure globale
  (top bar, navigation et méga menu, footer), accueil en sections,
  catalogue en grille avec filtres par catégorie, carte produit,
  fiche produit, panier et mini-panier, wishlist, compte client,
  blog lié aux produits, mobile — toutes les options réglées en
  administration, jamais par le visiteur. À utiliser dès qu'un projet
  e-commerce a une vitrine à construire ou à faire évoluer.
  / Build the storefront and purchase journey of a generic e-commerce
  shop on any stack: global structure, home sections, grid catalogue
  with per-category filters, product card and page, cart and
  mini-cart, wishlist, customer account, product-linked blog, mobile
  — every option set in administration, never by the visitor.
---

# Vitrine e-commerce générique

Statut : draft / experimental. Règles métier qui font foi :
`conventions/general/ecommerce.md` (principe directeur, tableau des
options configurables, garde-fous) — non recopiées ici. Socle front :
`conventions/general/frontend-experience.md` (recherche autocomplétée,
pagination/filtres/tri en URL, accessibilité, états, images
responsive) ; SEO/GEO et thème clair/sombre/système selon leurs
conventions. Ce skill dit comment assembler la vitrine ; il ne redéfinit
ni les prix, ni le stock, ni le paiement.

## Entrées

- Déclinaison de la boutique : attributs métier par catégorie, type de
  fiche, contenu éditorial, ton, identité visuelle, maquettes de
  référence éventuelles (inventaire des briques avant le front).
- Réglages d'administration en vigueur (tableau des options de la
  convention) : la vitrine les consomme, elle ne les décide pas.

## Structure globale (toutes les pages)

- **Top bar** d'annonce (offres, livraison gratuite) : contenu et
  activation réglés en admin ; le texte de livraison gratuite reflète
  la règle active (voir convention, livraison).
- **Navigation** : logo, menu principal avec **méga menu** catégories,
  champ de recherche à côté du menu, à droite : recherche, panier,
  favoris (wishlist), compte client. **Barre fixe ou non** selon le
  réglage admin. Sélecteurs langue/devise affichés seulement si
  activés en admin.
- **Fil d'Ariane** sur catalogue, produit et contenu ; **bouton retour
  en haut** dès que la page défile.
- **Modale newsletter** à l'arrivée si activée en admin, fermable,
  jamais réaffichée en boucle au même visiteur.
- **Footer** : marque, menu détaillé, inscription newsletter, rappel du
  seuil de livraison gratuite (règle active), mention paiement sécurisé
  et visuels des moyens acceptés, copyright, pages légales et d'aide.
- Pages système : 404 utile, maintenance, déconnexion ; pages légales,
  FAQ/guide/support, à propos, contact.

## Accueil

- **Carousel** des produits mis en avant (« featured »).
- **Sections de produits** (nouveautés, collections, meilleures ventes,
  promotions) : composition et ordre réglés en admin ; par section,
  produits **épinglés manuellement ou automatiques** selon la règle
  définie en admin. Sections éditoriales (avis, newsletter) selon la
  configuration.

## Catalogue, catégories, recherche

- **Grille produits**, pagination en bas de page, filtres et tri dans
  l'URL (socle front), compteurs justes.
- **Filtres à facettes** : prix, marque, attributs métier de la
  catégorie ; latéraux sur desktop, panneau coulissant sur mobile ;
  **choix des filtres affichés par catégorie, en admin**.
- **Recherche** tolérante aux fautes de frappe : le produit le plus
  pertinent mis en avant, plus des produits associés ou équivalents ;
  sans résultat, suggestions plutôt qu'impasse.
- **États vides soignés** : panier vide, wishlist vide, recherche sans
  résultat, catégorie sans produit — chacun avec une action proposée.

## Carte produit et aperçu rapide

- Photo, nom, prix et prix barré, badges, disponibilité, bouton
  d'ajout au panier révélé au survol — avec équivalent tactile et
  clavier (jamais d'action au survol seul).
- **Présentation des photos réglée en admin** : carrousel de photos sur
  chaque carte, ou une photo affichée et une seconde au survol.
- **Badges** (nouveau, promo %, mis en avant, rupture) : manuels ou
  automatiques selon un seuil défini en admin.
- **Aperçu rapide** depuis la carte : consultation et ajout au panier
  sans quitter la liste.

## Fiche produit

- Galerie, nom, prix et prix barré, description courte ; **sélecteurs
  adaptés au type de produit** (taille, couleur, quantité, attributs
  métier de la catégorie), affichés seulement quand pertinents ; le
  choix d'une variante met à jour prix, disponibilité et galerie si la
  variante a ses propres visuels.
- **Stock et disponibilité** affichés (en stock, rupture, précommande) ;
  **alerte retour en stock** sur les produits en rupture.
- **Avis clients** publiés après modération obligatoire (garde-fou de
  la convention) ; **produits associés** uniquement validés en admin ;
  récemment vus ; **comparateur** (2 à 4 produits, attributs métier)
  si activé pour la catégorie en admin.
- **Articles de blog/conseils liés** affichés sur la fiche ; dans
  l'autre sens, produits cités dans un article achetables depuis
  l'article ; associations définies en admin. Le blog est un point
  d'entrée SEO du site, pas un accessoire.
- **Kits/bundles** présentés tels que composés en admin : le visiteur
  achète le kit, il ne le compose pas à la place de la boutique.
- Test A/B de fiche produit si la boutique en mène un (réglé en admin,
  voir convention).

## Panier, mini-panier, wishlist

- **Page panier** : lignes (visuel, variante, quantité modifiable,
  prix), code promo, calcul du seuil de livraison gratuite, résumé,
  accès au checkout. **Aucun élément distrayant** dans le tunnel
  (panier, checkout).
- **Mini-panier** au clic panier et/ou après ajout, comportement réglé
  en admin : confirmation discrète, panneau coulissant ou modale.
- **Wishlist** : favoris, ajout au panier depuis la wishlist, état vide
  soigné. Panier et wishlist utilisables sans compte ; le compte est
  créé au checkout (convention).

## Compte client

- À l'arrivée : **commande en cours** (état et contenu) en évidence ;
  dernières commandes cliquables, **rachat** d'un produit déjà acheté ;
  suivi, retours/remboursements ; adresses ; informations de
  facturation et factures ; modes de paiement enregistrés si activés
  en admin ; notifications gérables ; wishlist, avis déposés, alertes
  retour en stock.
- Inscription et connexion selon les conventions identité : e-mail
  unique, indicateur de force du mot de passe, mémo anti-phishing,
  Google/Apple sans doublon, 2FA optionnelle client et obligatoire
  administrateur.

## Mobile et accessibilité

- Menu **off-canvas**, filtres en panneau coulissant, **bouton d'ajout
  au panier fixe** sur la fiche produit mobile.
- Socle accessibilité du front imposé : clavier complet, focus visible,
  contrastes en thème clair et sombre, libellés lecteurs d'écran.

## Recherche pilotée, avis, canaux

- La recherche vitrine consomme le pilotage admin (boosts,
  synonymes) sans casser la pertinence ; les termes sans résultat
  remontent en admin (`conventions/ecommerce/admin-operations.md`).
- Avis affichés : module natif modéré, ou plateforme tierce si la
  boutique a activé son extension — dans les deux cas, avis réels
  et modérés avant publication
  (`conventions/ecommerce/marketing-and-channels.md`).
- Les canaux externes (Facebook, Instagram, Google, Amazon)
  consomment le même catalogue réel que la vitrine ; aucun second
  catalogue divergent, aucune caisse de magasin.

## Vérification

- Chaque réglage admin (top bar, navigation fixe, modale, mini-panier,
  photos des cartes, sections, badges, filtres, comparateur, langue/
  devise) produit l'effet attendu dans la vitrine, dans les deux sens.
- Parcours type complet : accueil ou blog → catégorie ou recherche →
  fiche → panier → checkout → confirmation → suivi dans le compte.
- Aucun élément distrayant au panier ni au checkout ; états vides,
  chargement et erreur présents partout où des données arrivent.
