# Professions libérales — Gabarit d'offre commerciale / devis

Statut : draft / experimental, exemples génériques, aucun
projet réel. S'applique pendant le cadrage (BOOTSTRAP),
en complément des conventions — jamais à leur place.
Les transverses RBAC et RGPD/sécurité vivent en
conventions/policies, pas en companions.

Gabarit de devis pour le socle et les modules de ce
dossier. Tous les prix sont des variables `{{...}}` à
remplir au cas par cas, jamais figés dans la bibliothèque.

## Structure du devis

- Client : {{cabinet}}, profession : {{profession}},
  date : {{date}}, validité : {{validite_jours}} jours.
- Socle « Cabinet » : présence haut de gamme, pages
  d'expertise, qualification, rendez-vous, espace pièces,
  référencement local, mentions conformes, formation
  {{formation_heures}} h + guide écrit —
  {{prix_socle_ht}} € HT, délai {{delai_semaines}}
  semaines, acompte {{acompte_pourcent}} %.
- Option profession / modules retenus (un par ligne,
  renvoyant au fichier module correspondant) :
  {{module_1}} — {{prix_module_1_ht}} € HT.
- Abonnement sérénité : hébergement, mises à jour,
  sauvegardes, petites modifications, support —
  {{prix_abonnement_ht}} € HT/mois, sans engagement
  au-delà de {{engagement_mois}} mois.
- Total HT, TVA {{taux_tva}}, total TTC.

## Garanties et bornes à reprendre

- Maquette validée avant développement ; solde seulement
  après validation.
- Propriété du site et des contenus au client, export
  possible, pas de captivité.
- Hors périmètre : rédaction juridique/fiscale/
  réglementaire, publicité réglementée (règles ordinales
  vérifiées par profession avant toute promesse),
  logiciels métier existants.
- Argumentaire générique : un seul client signé peut
  rembourser l'investissement — à adapter, jamais chiffré
  sans les données du cabinet.
