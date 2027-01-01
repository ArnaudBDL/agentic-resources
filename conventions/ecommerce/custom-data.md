---
name: ecommerce-custom-data
description: Données personnalisées e-commerce protégées (champs typés verrouillables, immuables ou non, anti-doublon par similarité)
status: draft
maturity: experimental
---

# E-commerce — données personnalisées protégées

Ressource dédiée e-commerce, séparée des ressources génériques
préexistantes. Base qui fait foi :
`conventions/general/ecommerce.md`. Les attributs métier par
catégorie (filtres, comparateur, fiche produit) s'appuient sur ce
système générique de champs personnalisés plutôt que sur des
colonnes ajoutées au cas par cas dans le code.

## Principe

La boutique peut définir, en administration, des **champs
personnalisés typés** sur les objets de la plateforme (produit,
variante, client, commande, fournisseur, contenu) et des
**objets personnalisés** réutilisables (entrées structurées
affichables en vitrine), sans développement. Ces champs servent
aux filtres, aux collections/sections, à la recherche, aux
rapports et à l'affichage — à condition d'être protégés contre
les dérives : un champ mal défini casse les filtres et les
rapports de toute la boutique.

## Définition d'un champ : garde-fous admin

- **Nom du champ** et libellé affichable, objet concerné,
  **type de données accepté** choisi dans une liste fermée
  (texte court, texte long, nombre entier, décimal, booléen,
  date, choix dans une liste de valeurs, référence à un produit
  ou à un objet personnalisé, fichier/image) avec **contrôle du
  type à chaque écriture**, côté serveur : une valeur du mauvais
  type est refusée, jamais convertie en silence.
- Règles de validation déclarées à la création : obligatoire ou
  non, valeurs autorisées, bornes, format ; visibilité (admin
  seulement, vitrine, filtres, recherche, rapports) réglée par
  champ.
- **Type verrouillable** : l'administrateur peut **verrouiller le
  type une fois le champ créé** ; un type verrouillé ne change
  plus (un nouveau besoin = un nouveau champ, migration des
  valeurs écrite si nécessaire). Sans verrouillage explicite, un
  changement de type reste une opération sensible : aperçu des
  valeurs incompatibles, confirmation, journal.
- **Donnée immuable ou non, à définir à la création** : un champ
  déclaré **immuable** accepte une première valeur puis refuse
  toute modification (sauf procédure d'exception réservée à
  l'admin global, journalisée avec raison) ; un champ modifiable
  garde l'historique des valeurs quand il sert aux rapports ou
  aux commandes. Le choix immuable/modifiable est tracé et
  visible dans la définition du champ.
- Suppression d'un champ : archivage d'abord (valeurs conservées,
  champ masqué), suppression définitive seulement après aperçu
  des usages (filtres, sections, rapports, modèles d'e-mails qui
  le référencent) et confirmation ; jamais de disparition
  silencieuse d'une donnée utilisée.

## Anti-doublon par similarité

- **Un champ personnalisé similaire à un champ existant ne peut
  pas être recréé.** À la création, le système compare le nom
  proposé aux champs existants du même objet (et aux champs
  proches des autres objets) après normalisation : casse,
  accents, espaces, tirets et soulignés ignorés, singulier/pluriel
  rapprochés, **distance d'édition** pour les fautes
  d'orthographe et les syntaxes légèrement différentes.
- Similarité détectée = **création bloquée**, avec affichage des
  champs proches trouvés (nom, type, objet, usages) et choix
  explicite : réutiliser le champ existant, ou renommer de façon
  réellement distincte. Pas de bouton « créer quand même » pour
  un quasi-doublon : deux champs qui veulent dire la même chose
  finissent toujours par diverger (filtres vides, rapports faux).
- Le seuil de similarité est un réglage de plateforme documenté,
  testé sur des paires connues (faute d'une lettre, accent,
  pluriel, ordre des mots) ; les faux positifs légitimes se
  traitent en renommant clairement, pas en désactivant le
  contrôle.

## Usages et cohérence

- Un champ utilisable en filtre doit être typé et indexable ;
  les filtres par catégorie choisissent parmi les champs
  déclarés filtrables, jamais parmi du texte libre.
- Import/export CSV : les champs personnalisés voyagent avec
  leur définition (nom, type) ; un import qui crée un champ
  passe par les mêmes garde-fous (type, anti-doublon).
- Les extensions déclarent leurs champs par le même système,
  préfixés par l'extension, et ne peuvent ni redéfinir ni
  contourner un champ du socle.

## Critères de validation

- Valeur du mauvais type refusée côté serveur, message clair.
- Type verrouillé : modification du type impossible dans
  l'admin ; champ immuable : seconde écriture refusée, exception
  admin journalisée.
- Création d'un quasi-doublon (faute d'orthographe, accent,
  pluriel, tiret contre souligné) bloquée avec les champs
  proches affichés ; nom réellement distinct accepté.
- Champ archivé : valeurs conservées, usages signalés avant
  toute suppression définitive.
